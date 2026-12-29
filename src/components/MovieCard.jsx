
import { useWatchlist } from '../context/WatchlistContext'

function MovieCard({ movie, onSelect }) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist()
  const saved = isInWatchlist(movie.id)

  const handleWatchlist = (e) => {
    e.stopPropagation()
    if (saved) {
      removeFromWatchlist(movie.id)
    } else {
      addToWatchlist(movie)
    }
  }

  return (
    <div className="movie-card" onClick={() => onSelect(movie)}>
      <img
        src={movie.poster_url || 'https://placehold.co/300x450/252538/ffffff?text=Poster+Coming+Soon'}
        alt={movie.title}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = 'https://placehold.co/300x450/252538/ffffff?text=Poster+Coming+Soon'
        }}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</p>
        <p>{movie.release_date || 'Release date unavailable'}</p>
        <button onClick={handleWatchlist}>
          {saved ? '❤️ Remove from Watchlist' : '🤍 Add to Watchlist'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard
