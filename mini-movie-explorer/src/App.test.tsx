import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { searchMovies } from './services/movieApi'

vi.mock('./services/movieApi', () => ({ searchMovies: vi.fn() }))

const mockedSearchMovies = vi.mocked(searchMovies)

describe('App', () => {
  beforeEach(() => {
    mockedSearchMovies.mockReset()
  })

  async function searchForMovie(query: string) {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Search for a movie'), query)
    await user.click(screen.getByRole('button', { name: 'Search' }))
  }

  it('shows an empty result message', async () => {
    mockedSearchMovies.mockResolvedValueOnce([])
    await searchForMovie('No matches')

    expect(await screen.findByText('No movies found. Try a different title.')).toBeInTheDocument()
  })

  it('shows an API error message', async () => {
    mockedSearchMovies.mockRejectedValueOnce(new Error('Movie search is unavailable right now. Please try again.'))
    await searchForMovie('Alien')

    expect(await screen.findByRole('alert')).toHaveTextContent('Movie search is unavailable right now. Please try again.')
  })
})
