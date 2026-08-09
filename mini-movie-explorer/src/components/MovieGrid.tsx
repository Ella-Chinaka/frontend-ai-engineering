import type { Movie } from '../types/movie'
import { MovieCard } from './MovieCard'

interface MovieGridProps {
  movies: Movie[]
}

export function MovieGrid({ movies }: MovieGridProps) {
  return <section className="movie-grid" aria-label="Movie search results">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</section>
}
