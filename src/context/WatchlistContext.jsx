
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

  const addToWatchlist = (movie) => {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous
      }
      return [...previous, movie]
    })
  }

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
