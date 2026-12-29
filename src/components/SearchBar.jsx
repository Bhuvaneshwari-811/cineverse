
import { useState, useEffect } from 'react'

const movieSuggestions = [
  'Inception',
  'Interstellar',
  'The Dark Knight',
  'Avatar',
  'Titanic',
  'Avengers: Endgame',
]

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim()) {
        const results = movieSuggestions.filter((movie) =>
          movie.toLowerCase().includes(searchTerm.toLowerCase())
        )
        setSuggestions(results)
      } else {
        setSuggestions([])
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      onSearch(searchTerm)
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (movie) => {
    setSearchTerm(movie)
    onSearch(movie)
    setSuggestions([])
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div style={{ flex: 1, position: 'relative' }}>
        <input
          type="text"
          placeholder="Search your favourite movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {suggestions.length > 0 && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: '#252538',
              borderRadius: '6px',
              zIndex: 10,
            }}
          >
            {suggestions.map((movie) => (
              <p
                key={movie}
                onClick={() => handleSuggestionClick(movie)}
                style={{
                  padding: '12px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #444',
                }}
              >
                {movie}
              </p>
            ))}
          </div>
        )}
      </div>

      <button type="submit">Search</button>
    </form>
  )
}

export default SearchBar
