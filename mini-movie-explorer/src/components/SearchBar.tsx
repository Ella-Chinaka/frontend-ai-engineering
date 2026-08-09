import type { FormEvent } from 'react'

interface SearchBarProps {
  query: string
  isLoading: boolean
  onQueryChange: (query: string) => void
  onSearch: () => void
}

export function SearchBar({ query, isLoading, onQueryChange, onSearch }: SearchBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch()
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="movie-search">Search for a movie</label>
      <input id="movie-search" className="search-input" type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search for a movie…" />
      <button className="search-button" type="submit" disabled={isLoading || !query.trim()}>{isLoading ? 'Searching…' : 'Search'}</button>
    </form>
  )
}
