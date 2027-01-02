
import { createContext, useContext, useEffect, useState } from 'react'

const WatchlistContext = createContext()

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    const savedMovies = localStorage.getItem('cineverse-watchlist')
    return savedMovies ? JSON.parse(savedMovies) : []
  })

  useEffect(() => {
    localStorage.setItem('cineverse-watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  // CREATE: Add movie
  const addToWatchlist = (movie) => {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous
      }

      return [...previous, { ...movie, status: 'Want to Watch' }]
    })
  }

  // READ: Display watchlist
  const getWatchlist = () => {
    return watchlist
  }

  // UPDATE: Change movie status
  const updateMovieStatus = (movieId, newStatus) => {
    setWatchlist((previous) =>
      previous.map((movie) =>
        movie.id === movieId
          ? { ...movie, status: newStatus }
          : movie
      )
    )
  }

  // DELETE: Remove movie
  const removeFromWatchlist = (movieId) => {
    setWatchlist((previous) =>
      previous.filter((movie) => movie.id !== movieId)
    )
  }

  const isInWatchlist = (movieId) => {
    return watchlist.some((movie) => movie.id === movieId)
  }

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        getWatchlist,
        updateMovieStatus,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  return useContext(WatchlistContext)
}
