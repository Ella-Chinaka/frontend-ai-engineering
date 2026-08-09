# CLAUDE.md

## Project

FlyRank Frontend AI Engineering — Mini Movie Explorer

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library
- Git
- GitHub

## Coding Conventions

- Use TypeScript.
- Write clean and readable code.
- Prefer reusable components where they provide clear value.
- Use functional React components.
- Follow Conventional Commits.
- Prioritize accessibility and responsive design.
- Avoid unnecessary abstractions for this small application.

## AI Collaboration

Claude should:

- Explain solutions before implementing them when requested.
- Inspect the existing codebase before making significant changes.
- Suggest best practices while considering the project's current scope.
- Avoid making assumptions about project requirements.
- Run relevant tests and the production build after significant changes.
- Clearly report any errors, warnings, or limitations discovered during verification.

## Project Rules

- Build reusable components when UI or logic is genuinely repeated.
- Keep application state simple and colocated with the components that need it.
- Handle loading, error, empty-result, and successful states for API-driven features.
- New features should include appropriate tests before they are considered complete.

## Required Implementation Rules

- **Responsive CSS:** Do not add inherited global width, max-width, min-width, or overflow constraints on `html`, `body`, `#root`, or top-level layout wrappers that unnecessarily restrict the viewport. Layouts must work across mobile, tablet, and desktop sizes.

- **API and environment variables:** Never hard-code API keys, tokens, or secrets in source code or committed configuration files. Use Vite's `VITE_` environment-variable convention for values that must be accessed by client-side code, and remember that `VITE_*` values are exposed to the browser and must therefore never contain true secrets.

- **Verification:** After significant UI, API, or data-flow changes, run the test suite and production build before considering the work complete:
  `npm test -- --run` and `npm run build`.

- **Remote poster fallback:** If a movie poster request fails or no poster is available, render a styled fallback with accessible text instead of displaying a broken image or leaving an empty card.

- **API error handling:** Handle common API failures such as authentication errors, rate limits, network failures, and unexpected responses without exposing raw provider errors directly to users.

- **Accessibility:** Interactive elements must have appropriate accessible labels, keyboard support, and meaningful feedback for loading, errors, and search results.