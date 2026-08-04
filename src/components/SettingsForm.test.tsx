import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SettingsForm } from './SettingsForm'

describe('SettingsForm', () => {
  it('renders form with name and email fields', () => {
    render(<SettingsForm onSubmit={vi.fn()} />)

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Save Settings/i })).toBeInTheDocument()
  })

  it('shows validation errors on blur with invalid data', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    await user.click(nameInput)
    await user.click(emailInput)

    expect(screen.getByText(/Name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument()
  })

  it('validates name format', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    await user.type(nameInput, 'John123')
    await user.type(emailInput, 'john@example.com')
    await user.tab()

    expect(screen.getByText(/Name can only contain letters/i)).toBeInTheDocument()
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'invalid-email')
    await user.tab()

    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<SettingsForm onSubmit={onSubmit} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)
    const submitButton = screen.getByRole('button', { name: /Save Settings/i })

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.click(submitButton)

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
      })
    })
  })

  it('disables submit button when form is invalid', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const submitButton = screen.getByRole('button', { name: /Save Settings/i })
    expect(submitButton).toBeDisabled()

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')

    await waitFor(() => {
      expect(submitButton).not.toBeDisabled()
    })
  })

  it('shows saving state during submission', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn(() => new Promise(resolve => setTimeout(resolve, 100)))
    render(<SettingsForm onSubmit={onSubmit} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)
    const submitButton = screen.getByRole('button', { name: /Save Settings/i })

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.click(submitButton)

    expect(screen.getByRole('button', { name: /Saving/i })).toBeInTheDocument()
    expect(submitButton).toBeDisabled()

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Save Settings/i })).toBeInTheDocument()
    })
  })

  it('validates name minimum length', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    await user.type(nameInput, 'J')
    await user.type(emailInput, 'john@example.com')
    await user.tab()

    expect(screen.getByText(/Name must be at least 2 characters/i)).toBeInTheDocument()
  })

  it('validates name maximum length', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    const longName = 'a'.repeat(51)
    await user.type(nameInput, longName)
    await user.type(emailInput, 'john@example.com')
    await user.tab()

    expect(screen.getByText(/Name must not exceed 50 characters/i)).toBeInTheDocument()
  })

  it('allows keyboard navigation through form fields', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    nameInput.focus()
    expect(document.activeElement).toBe(nameInput)

    await user.tab()
    expect(document.activeElement).toBe(emailInput)
  })

  it('has proper ARIA attributes for accessibility', async () => {
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)

    expect(nameInput).toHaveAttribute('aria-invalid', 'false')
    expect(nameInput).toHaveAttribute('aria-required', 'true')
    expect(nameInput).toHaveAttribute('autocomplete', 'name')

    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('aria-invalid', 'false')
    expect(emailInput).toHaveAttribute('aria-required', 'true')
    expect(emailInput).toHaveAttribute('autocomplete', 'email')
  })

  it('clears errors when user starts typing', async () => {
    const user = userEvent.setup()
    render(<SettingsForm onSubmit={vi.fn()} />)

    const nameInput = screen.getByLabelText(/Full Name/i)

    await user.click(nameInput)
    await user.click(screen.getByLabelText(/Email Address/i))

    expect(screen.getByText(/Name is required/i)).toBeInTheDocument()

    await user.click(nameInput)
    await user.type(nameInput, 'John')

    expect(screen.queryByText(/Name is required/i)).not.toBeInTheDocument()
  })
})