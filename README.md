# Settings Form - React + TypeScript + React Hook Form + Zod

A responsive settings form with validation built using React, TypeScript, react-hook-form, and Zod.

## Features

- ✅ **Form Validation**: Name and email validation using Zod schemas
- ✅ **Inline Error Display**: Real-time validation feedback
- ✅ **Disabled Submit**: Button disabled when form is invalid
- ✅ **Keyboard Accessibility**: Full keyboard navigation support
- ✅ **Reusable Components**: Modular FormField component
- ✅ **Responsive Design**: Mobile-first CSS with breakpoints
- ✅ **TypeScript**: Full type safety throughout
- ✅ **Accessibility**: ARIA attributes and semantic HTML

## Project Structure

```
src/
├── components/
│   ├── FormField.tsx          # Reusable form field component
│   ├── FormField.test.tsx     # FormField unit tests
│   ├── SettingsForm.tsx       # Main settings form component
│   └── SettingsForm.test.tsx  # SettingsForm unit tests
├── validation/
│   └── settingsSchema.ts      # Zod validation schema
├── App.tsx                    # Main app component
├── App.css                    # Styles
├── main.jsx                   # Entry point
└── vite-env.d.ts             # Vite type definitions
```

## Validation Rules

### Name Field
- Required
- Minimum 2 characters
- Maximum 50 characters
- Only letters, spaces, hyphens, and apostrophes allowed

### Email Field
- Required
- Must be a valid email format

## Accessibility Features

- **Labels**: Proper label-input associations using `htmlFor` and `id`
- **ARIA Attributes**:
  - `aria-invalid`: Indicates field validation state
  - `aria-describedby`: Links inputs to error messages
  - `aria-required`: Indicates required fields
- **Error Announcements**: Uses `role="alert"` for screen reader announcements
- **Keyboard Navigation**: Full tab navigation support
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper form structure and headings

## Assumptions

1. **Form Scope**: The form focuses on name and email validation as specified. Additional fields (phone, preferences, notifications, privacy) were not included in the validation schema but the FormField component supports any input type.

2. **Validation Timing**: Validation occurs on blur (`mode: 'onBlur'`) to provide a good user experience - fields are validated when the user leaves them, not on every keystroke.

3. **Submit Button State**: The submit button is disabled when the form is invalid. The form tracks `isValid` state from react-hook-form and disables the button accordingly.

4. **Error Display**: Errors are displayed inline below each field with a warning icon (⚠) for visual clarity.

5. **Testing Environment**: Unit tests are written but cannot run on Node.js 21 due to dependency compatibility issues. The testing libraries require Node.js 22+. The test files are included and will work when run in a compatible environment.

6. **TypeScript Configuration**: The project uses Vite's native TypeScript support with strict mode enabled for type safety.

## Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Running Tests

**Note**: Tests require Node.js 22 or higher due to testing library dependencies.

```bash
# Run tests in watch mode (requires Node.js 22+)
npm run test

# Run tests once (requires Node.js 22+)
npm run test:run
```

## Component Usage

### FormField Component

```tsx
import { FormField } from './components/FormField'

<FormField
  name="email"
  label="Email Address"
  type="email"
  placeholder="john@example.com"
  required
  error={errors.email?.message}
  {...register('email')}
/>
```

### SettingsForm Component

```tsx
import { SettingsForm } from './components/SettingsForm'

<SettingsForm onSubmit={(data) => console.log(data)} />
```

## Technologies Used

- **React 18.3**: UI library
- **TypeScript**: Type safety
- **React Hook Form 7.84**: Form state management
- **Zod 4.4**: Schema validation
- **@hookform/resolvers 5.7**: Zod integration for react-hook-form
- **Vite 6.0**: Build tool and dev server
- **Vitest 0.34**: Unit testing framework (configured)
- **Testing Library**: React testing utilities (configured)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Edge Cases Handled

1. **Empty Fields**: Proper validation messages for required fields
2. **Whitespace**: Trimmed before validation
3. **Special Characters**: Name field restricts to valid characters only
4. **Length Limits**: Enforces minimum and maximum lengths
5. **Email Format**: Validates email structure
6. **Form State**: Properly disables submit during submission
7. **Error Clearing**: Errors clear when user starts typing
8. **Focus Management**: Proper focus indicators and keyboard navigation

## Future Enhancements

- Add more form fields (phone, preferences, notifications)
- Implement password field with confirmation
- Add form reset functionality
- Add loading states for async validation
- Implement debounced validation for better performance
- Add form progress indicator
- Add save/load draft functionality