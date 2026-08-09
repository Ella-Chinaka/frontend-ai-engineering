import { useState } from 'react'
import { MovieGrid } from './components/MovieGrid'
import { SearchBar } from './components/SearchBar'
import { searchMovies } from './services/movieApi'
import type { Movie } from './types/movie'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async () => {
    const trimmedQuery = query.trim()
    if (!trimmedQuery) return

    setIsLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      setMovies(await searchMovies(trimmedQuery))
    } catch (searchError) {
      setMovies([])
      setError(searchError instanceof Error ? searchError.message : 'Something went wrong while searching for movies.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app">
      <section className="movie-explorer" aria-labelledby="page-title">
        <header className="page-header">
          <p className="eyebrow">Discover your next watch</p>
          <h1 id="page-title">Mini Movie Explorer</h1>
          <p>Search the movie database and find something for tonight.</p>
        </header>
        <SearchBar query={query} isLoading={isLoading} onQueryChange={setQuery} onSearch={handleSearch} />
        {isLoading && <p className="status-message" role="status">Searching for movies…</p>}
        {error && <p className="status-message error-message" role="alert">{error}</p>}
        {!isLoading && !error && hasSearched && movies.length === 0 && <p className="status-message">No movies found. Try a different title.</p>}
        {!isLoading && !error && movies.length > 0 && <MovieGrid movies={movies} />}
      </section>
    </div>
  )
}

export default App
