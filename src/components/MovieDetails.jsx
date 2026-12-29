function MovieDetails({ movie, onClose }) {
  if (!movie) return null

  return (
    <div className="movie-details">
      <button onClick={onClose}>✖ Close</button>

      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://placehold.co/300x450'
        }
        alt={movie.title}
      />

      <h2>{movie.title}</h2>

      <p>⭐ Rating: {movie.vote_average?.toFixed(1) || 'N/A'}</p>

      <p>Release Date: {movie.release_date || 'N/A'}</p>

      <p>{movie.overview || 'No description available.'}</p>
    </div>
  )
}

export default MovieDetails