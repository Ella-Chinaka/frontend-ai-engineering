import { useState } from 'react'
import type { Movie } from '../types/movie'

interface MovieCardProps {
  movie: Movie
}

const imageBaseUrl = 'https://image.tmdb.org/t/p/w500'

export function MovieCard({ movie }: MovieCardProps) {
  const [hasPosterError, setHasPosterError] = useState(false)
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : 'Release date unavailable'
  const showPoster = movie.posterPath && !hasPosterError

  return (
    <article className="movie-card">
      {showPoster ? <img className="movie-poster" src={`${imageBaseUrl}${movie.posterPath}`} alt={`${movie.title} poster`} loading="lazy" onError={() => setHasPosterError(true)} /> : <div className="poster-placeholder" aria-label="Poster unavailable">No poster available</div>}
      <div className="movie-details"><h2 className="movie-title">{movie.title}</h2><p className="movie-year">{year}</p></div>
    </article>
  )
}
