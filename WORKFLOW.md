# AI-Assisted Development Workflow

## Feature

Mini Movie Explorer — movie search and browsing interface.

## Round One: Vague AI Prompt

The first implementation was created from a simple request to build a small movie explorer using React and a movie API. The AI generated the initial application structure, API service, search interface, movie cards, responsive styling, and loading/error states.

The initial version compiled successfully, but review revealed several issues. The most noticeable was a leftover `#root` CSS rule with a `max-width` of 600px from the previous Settings Form project. This prevented the movie grid from using the available desktop width even though the new application had wider responsive styles.

The initial version also had no remaining tests after the old Settings Form tests were removed. Running Vitest therefore failed with `No test files found`.

## Round Two: Engineered AI Workflow

The second round used a more precise development process. The AI was first asked to inspect the existing project and propose a simple component structure before implementation. The implementation prompt then specified the existing React + TypeScript + Vite stack, required environment variables for the API key, loading/error/empty states, responsive behavior, and verification through tests and a production build.

The review stage also specifically checked API handling, accessibility, responsive behavior, edge cases, security, testing, and obsolete code.

The improved version removed the inherited global width restriction, added a fallback for failed movie poster images, added lazy loading, removed obsolete Settings Form files and dependencies, and added tests for the search bar, movie cards, and application states.

## Correctness

The engineered workflow produced stronger verification. The final implementation passed both the test suite and production build. Vitest reported 3 test files and 6 passing tests, while `npm run build` completed successfully.

## Accessibility and Edge Cases

The improved implementation handles missing or failed poster images with an accessible fallback. Loading, error, empty-result, and successful states are also explicitly handled. The review identified additional accessibility and API robustness improvements that can be addressed as the application develops.

## Review Effort

The vague approach was initially faster but required more corrective review because important project remnants and edge cases were missed. The engineered approach required more planning and review upfront but reduced uncertainty and made verification measurable.

## AI Mistake Caught

One concrete AI mistake was allowing the old `#root { max-width: 600px; }` styling from the Settings Form project to remain. I identified the conflict during review and removed it so the movie explorer could use its intended responsive layout.

## Conclusion

The comparison showed that a precise AI workflow is more reliable than accepting an initial generated implementation. Planning, file-aware instructions, explicit constraints, review, and automated verification produced a more maintainable and testable result.