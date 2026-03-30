# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run lint      # Run ESLint
npm test          # Run all tests (Vitest)
npx vitest run tests/components/Navbar.test.tsx  # Run a single test file
```

## Architecture

**Pocket Heist** is a Next.js 16 app with two route groups:

- `app/(public)/` — unauthenticated pages: splash (`/`), `/login`, `/signup`, `/preview`. The root `/` page is intended as a redirect: logged-in users go to `/heists`, others to `/login` (redirect logic not yet implemented).
- `app/(dashboard)/` — authenticated pages under `/heists`, wrapped in a layout that renders the `Navbar`. Includes `/heists` (list), `/heists/create`, and `/heists/[id]`.

**Components** live in `components/<ComponentName>/` with an `index.ts` barrel, a `.tsx` file, and a `.module.css` file co-located.

**Styling** uses Tailwind CSS v4 (via `@tailwindcss/postcss`) plus CSS Modules for component-scoped styles. Global styles are in `app/globals.css`.

**Testing** uses Vitest + jsdom + React Testing Library. Tests live in `tests/` mirroring the source structure. Path aliases (`@/`) resolve via `vite-tsconfig-paths`.

## Conventions

- When creating a new page in `app/(public)/`, always add a corresponding link to it in the header nav in `app/(public)/layout.tsx`.
