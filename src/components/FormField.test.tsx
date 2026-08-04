import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FormField } from './FormField'

describe('FormField', () => {
  it('renders label and input correctly', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        placeholder="Enter text"
      />
    )

    expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument()
  })

  it('displays error message when provided', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        error="This field is required"
      />
    )

    expect(screen.getByRole('alert')).toHaveTextContent('This field is required')
    expect(screen.getByLabelText('Test Label')).toHaveAttribute('aria-invalid', 'true')
  })

  it('does not display error message when not provided', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
      />
    )

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Test Label')).toHaveAttribute('aria-invalid', 'false')
  })

  it('sets aria-describedby when error is present', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        error="Error message"
      />
    )

    const input = screen.getByLabelText('Test Label')
    expect(input).toHaveAttribute('aria-describedby', 'testField-error')
  })

  it('does not set aria-describedby when no error', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
      />
    )

    const input = screen.getByLabelText('Test Label')
    expect(input).not.toHaveAttribute('aria-describedby')
  })

  it('sets aria-required when required prop is true', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        required
      />
    )

    expect(screen.getByLabelText('Test Label')).toHaveAttribute('aria-required', 'true')
  })

  it('sets aria-required to false when required prop is not provided', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
      />
    )

    expect(screen.getByLabelText('Test Label')).toHaveAttribute('aria-required', 'false')
  })

  it('applies error class when error is present', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        error="Error message"
      />
    )

    const input = screen.getByLabelText('Test Label')
    expect(input).toHaveClass('form-input-error')
  })

  it('does not apply error class when no error', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
      />
    )

    const input = screen.getByLabelText('Test Label')
    expect(input).not.toHaveClass('form-input-error')
  })

  it('forwards ref to input element', () => {
    const ref = vi.fn()
    render(
      <FormField
        name="testField"
        label="Test Label"
        ref={ref}
      />
    )

    expect(ref).toHaveBeenCalled()
  })

  it('passes additional props to input element', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
        data-testid="custom-input"
        autoComplete="email"
      />
    )

    const input = screen.getByTestId('custom-input')
    expect(input).toHaveAttribute('autocomplete', 'email')
  })

  it('handles input changes', () => {
    const handleChange = vi.fn()
    render(
      <FormField
        name="testField"
        label="Test Label"
        onChange={handleChange}
      />
    )

    const input = screen.getByLabelText('Test Label')
    fireEvent.change(input, { target: { value: 'test value' } })
    expect(handleChange).toHaveBeenCalled()
  })

  it('handles keyboard navigation', () => {
    render(
      <FormField
        name="testField"
        label="Test Label"
      />
    )

    const input = screen.getByLabelText('Test Label')
    input.focus()
    expect(document.activeElement).toBe(input)
  })
})