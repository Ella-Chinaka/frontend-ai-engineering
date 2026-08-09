import type { Movie } from '../types/movie'

interface TmdbMovie { id: number; title: string; release_date: string; poster_path: string | null }
interface SearchMoviesResponse { results: TmdbMovie[] }

const apiBaseUrl = 'https://api.themoviedb.org/3'

export async function searchMovies(query: string): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY
  if (!apiKey) throw new Error('Movie search is not configured. Add VITE_TMDB_API_KEY to your .env file.')
  const response = await fetch(`${apiBaseUrl}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}`)
  if (!response.ok) throw new Error('Movie search is unavailable right now. Please try again.')
  const data: SearchMoviesResponse = await response.json()
  return data.results.map(({ id, title, release_date: releaseDate, poster_path: posterPath }) => ({ id, title, releaseDate, posterPath }))
}
