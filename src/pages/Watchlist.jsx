
import { useWatchlist } from '../context/WatchlistContext'

function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist()

  return (
    <section className="movies">
      <h2>❤️ My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p>Your watchlist is empty. Add your favourite movies!</p>
      ) : (
        <div className="movie-list">
          {watchlist.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : 'https://placehold.co/300x450?text=No+Poster'
                }
                alt={movie.title}
              />

              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</p>

                <button onClick={() => removeFromWatchlist(movie.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Watchlist
