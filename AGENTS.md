# Asset Service: team conventions

These conventions apply to every engineer and every AI agent working in this repo.

## Code style
- File names use kebab-case (for example `asset-store.ts`).
- Functions and variables use camelCase.
- No `any` types. Define an interface instead.

## Errors
- Every route returns errors through `sendError` in `src/utils/errors.ts`,
  so clients always get `{ error: { code, message } }`.

## Tests
- Every new or changed function gets a Vitest test in `tests/`.
- Run `npm test` and `npm run lint` before opening a pull request.

## Pull requests
- Keep changes small and focused on one ticket.
- Reference the ticket ID (for example ASSET-142) in the PR title.
