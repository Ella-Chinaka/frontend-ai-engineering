import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('submits a search', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()

    render(<SearchBar query="Alien" isLoading={false} onQueryChange={vi.fn()} onSearch={onSearch} />)
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(onSearch).toHaveBeenCalledOnce()
  })
})
