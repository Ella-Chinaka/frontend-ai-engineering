import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { settingsSchema, type SettingsFormData } from '../validation/settingsSchema'
import { FormField } from './FormField'

interface SettingsFormProps {
  onSubmit: (data: SettingsFormData) => void
}

export const SettingsForm = ({ onSubmit }: SettingsFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    mode: 'onBlur',
  })

  const isFormInvalid = !isValid && Object.keys(errors).length > 0

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="settings-form" noValidate>
      <FormField
        name="name"
        label="Full Name"
        placeholder="John Doe"
        autoComplete="name"
        required
        error={errors.name?.message}
        {...register('name')}
      />

      <FormField
        name="email"
        label="Email Address"
        type="email"
        placeholder="john@example.com"
        autoComplete="email"
        required
        error={errors.email?.message}
        {...register('email')}
      />

      <button
        type="submit"
        className="submit-button"
        disabled={isFormInvalid || isSubmitting}
        aria-disabled={isFormInvalid || isSubmitting}
      >
        {isSubmitting ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  )
}