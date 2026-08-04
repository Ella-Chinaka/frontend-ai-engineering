import { forwardRef } from 'react'

interface FormFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: string
  label: string
  error?: string
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ name, label, error, id, required, ...props }, ref) => {
    const inputId = id || name
    const errorId = `${name}-error`
    const describedBy = error ? errorId : undefined

    return (
      <div className="form-field">
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          name={name}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          aria-required={required || false}
          className={`form-input ${error ? 'form-input-error' : ''}`}
          {...props}
        />
        {error && (
          <span id={errorId} className="form-error" role="alert">
            {error}
          </span>
        )}
      </div>
    )
  }
)

FormField.displayName = 'FormField'
