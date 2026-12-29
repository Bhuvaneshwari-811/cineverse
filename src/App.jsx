

import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieDetails from './components/MovieDetails'
import SortBar from './components/SortBar'
import Watchlist from './pages/Watchlist'

const IMAGE = 'https://image.tmdb.org/t/p/w500'

const demoMovies = [
  {
    id: 1,
    title: 'Kalki 2898 AD',
    poster_path: null,
    poster_url: null,
    vote_average: 8.0,
    release_date: '2024-06-27',
    overview: 'A futuristic science fiction action adventure.'
  },
  {
    id: 2,
    title: 'Salaar',
    poster_path: null,
    poster_url: null,
    vote_average: 7.8,
    release_date: '2023-12-22',
    overview: 'An action-packed story of friendship and power.'
  },
  {
    id: 3,
    title: 'Hanu-Man',
    poster_path: null,
    poster_url: null,
    vote_average: 7.9,
    release_date: '2024-01-12',
    overview: 'A superhero adventure inspired by Indian mythology.'
  },
  {
    id: 4,
    title: 'RRR',
    poster_path: '/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg',
    poster_url: `${IMAGE}/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg`,
    vote_average: 8.0,
    release_date: '2022-03-25',
    overview: 'An epic action drama about two revolutionaries.'
  },
  {
    id: 5,
    title: 'Devara: Part 1',
    poster_path: null,
    poster_url: null,
    vote_average: 6.5,
    release_date: '2024-09-27',
    overview: 'An action drama set in a coastal village.'
  },
  {
    id: 6,
    title: 'Eega',
    poster_path: null,
    poster_url: null,
    vote_average: 7.7,
    release_date: '2012-07-06',
    overview: 'A fantasy revenge story with an unusual hero.'
  },
  {
    id: 7,
    title: 'Interstellar',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    poster_url: `${IMAGE}/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`,
    vote_average: 8.7,
    release_date: '2014-11-07',
    overview: 'A space exploration journey beyond the galaxy.'
  },
  {
    id: 8,
    title: 'Inception',
    poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    poster_url: `${IMAGE}/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg`,
    vote_average: 8.8,
    release_date: '2010-07-16',
    overview: 'A mind-bending science fiction thriller.'
  },
  {
    id: 9,
    title: 'Avatar',
    poster_path: '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg',
    poster_url: `${IMAGE}/kyeqWdyUXW608qlYkRqosgbbJyK.jpg`,
    vote_average: 7.9,
    release_date: '2009-12-18',
    overview: 'A journey into the beautiful world of Pandora.'
  },
  {
    id: 10,
    title: 'Avengers: Endgame',
    poster_path: '/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    poster_url: `${IMAGE}/or06FN3Dka5tukK1e9sl16pB3iy.jpg`,
    vote_average: 8.4,
    release_date: '2019-04-26',
    overview: 'Superheroes unite for their biggest battle.'
  },
  {
    id: 11,
    title: 'Spider-Man: No Way Home',
    poster_path: '/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    poster_url: `${IMAGE}/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg`,
    vote_average: 8.0,
    release_date: '2021-12-17',
    overview: 'Spider-Man faces a multiverse adventure.'
  },
  {
    id: 12,
    title: 'Dune: Part Two',
    poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    poster_url: `${IMAGE}/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg`,
    vote_average: 8.5,
    release_date: '2024-03-01',
    overview: 'A science fiction adventure across a desert planet.'
  },
  {
    id: 13,
    title: 'The Dark Knight',
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    poster_url: `${IMAGE}/qJ2tW6WMUDux911r6m7haRef0WH.jpg`,
    vote_average: 9.0,
    release_date: '2008-07-18',
    overview: 'Batman faces his most dangerous enemy.'
  },
  {
    id: 14,
    title: 'Iron Man',
    poster_path: '/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',
    poster_url: `${IMAGE}/78lPtwv72eTNqFW9COBYI0dWDJa.jpg`,
    vote_average: 7.9,
    release_date: '2008-05-02',
    overview: 'A genius inventor becomes an armored superhero.'
  },
  {
    id: 15,
    title: 'The Matrix',
    poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    poster_url: `${IMAGE}/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg`,
    vote_average: 8.7,
    release_date: '1999-03-31',
    overview: 'A hacker discovers the truth about reality.'
  },
  {
    id: 16,
    title: 'Guardians of the Galaxy',
    poster_path: '/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg',
    poster_url: `${IMAGE}/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg`,
    vote_average: 8.0,
    release_date: '2014-08-01',
    overview: 'A team of unlikely heroes saves the galaxy.'
  },
  {
    id: 17,
    title: 'Jurassic World',
    poster_path: '/A0LZHXUzo5C60Oahvt7VxvwuzHw.jpg',
    poster_url: `${IMAGE}/A0LZHXUzo5C60Oahvt7VxvwuzHw.jpg`,
    vote_average: 7.0,
    release_date: '2015-06-12',
    overview: 'Dinosaurs return in a thrilling adventure.'
  },
  {
    id: 18,
    title: 'Ready Player One',
    poster_path: '/pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg',
    poster_url: `${IMAGE}/pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg`,
    vote_average: 7.6,
    release_date: '2018-03-29',
    overview: 'A gamer enters an exciting virtual world.'
  }
]

function Home() {
  const [movies, setMovies] = useState(demoMovies)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [sortType, setSortType] = useState('default')

  const handleSearch = (searchTerm) => {
    const results = demoMovies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setMovies(results)
    setSortType('default')
  }

  const handlePopular = () => {
    setMovies(demoMovies)
    setSortType('default')
  }

  const sortedMovies = [...movies]

  if (sortType === 'high') {
    sortedMovies.sort((a, b) => b.vote_average - a.vote_average)
  } else if (sortType === 'low') {
    sortedMovies.sort((a, b) => a.vote_average - b.vote_average)
  } else if (sortType === 'latest') {
    sortedMovies.sort((a, b) =>
      new Date(b.release_date) - new Date(a.release_date)
    )
  }

  return (
    <>
      <section className="hero">
        <h1>Welcome to CINEVERSE</h1>
        <p>Discover Movies. Explore Universes.</p>

        <SearchBar onSearch={handleSearch} />

        <button onClick={handlePopular}>
          Explore Popular Movies
        </button>
      </section>

      <section className="movies">
        <h2>Discover Movies 🎬</h2>

        <SortBar onSort={setSortType} />

        {sortedMovies.length > 0 ? (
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
        <Link to="/" className="logo">🎬 CINEVERSE</Link>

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
