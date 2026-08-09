import { fireEvent, render, screen } from '@testing-library/react'
import { MovieCard } from './MovieCard'

const movie = { id: 1, title: 'Alien', releaseDate: '1979-05-25', posterPath: '/poster.jpg' }

describe('MovieCard', () => {
  it('displays movie information and its poster', () => {
    render(<MovieCard movie={movie} />)

    expect(screen.getByRole('heading', { name: 'Alien' })).toBeInTheDocument()
    expect(screen.getByText('1979')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Alien poster' })).toHaveAttribute('loading', 'lazy')
  })

  it('displays a fallback when there is no poster', () => {
    render(<MovieCard movie={{ ...movie, posterPath: null }} />)

    expect(screen.getByLabelText('Poster unavailable')).toBeInTheDocument()
  })

  it('displays a fallback when a poster fails to load', () => {
    render(<MovieCard movie={movie} />)
    fireEvent.error(screen.getByRole('img', { name: 'Alien poster' }))

    expect(screen.getByLabelText('Poster unavailable')).toBeInTheDocument()
  })
})
