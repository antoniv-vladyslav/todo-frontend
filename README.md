# Task Manager — Web Client

Next.js front-end for the collaborative to-do API. Users sign in, manage their
lists, invite collaborators by email, and work on tasks together with per-list
roles.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **Redux Toolkit** + **RTK Query** for state and data fetching
- **react-hook-form** + **zod** for forms and validation
- **shadcn/ui** components, **next-themes** for dark mode
- **Feature-Sliced Design** architecture

## Architecture

The code follows Feature-Sliced Design. Each layer only depends on the layers
below it:

```
app/        Next.js routes + app composition (store, providers, listeners)
widgets/    composite UI blocks (header, lists-grid, task-board, members-panel)
features/   user interactions (auth, list, task, member actions)
entities/   business entities (user, list, task, member) + their RTK Query API
shared/     framework-agnostic API client, config, types and helpers
components/  shadcn/ui primitives (shared design system)
```

## Authentication

- RTK Query talks to the API through a single `baseQueryWithReauth`.
- The access token is attached to every request; on a `401` the client
  transparently calls `/auth/refresh`, stores the rotated tokens, and retries
  the original request (refreshes are de-duplicated).
- Tokens live in `localStorage`; the Redux `auth` slice holds the current user.

> Tokens are kept in `localStorage` for simplicity. A production app may prefer
> httpOnly cookies to reduce XSS exposure.

## Getting started

The API must be running first (see the backend `README`), reachable at the URL
in `NEXT_PUBLIC_API_URL`.

```bash
npm install
cp .env.example .env.local      # NEXT_PUBLIC_API_URL=http://localhost:3000/api
npm run dev -- -p 3001
```

Sign in with a seeded account (password `password123`): `owner@example.com`,
`admin@example.com`, or `viewer@example.com`.

## Scripts

| Script              | Description              |
| ------------------- | ------------------------ |
| `npm run dev`       | Start the dev server     |
| `npm run build`     | Production build         |
| `npm run start`     | Run the production build |
| `npm run lint`      | Lint                     |
| `npm run typecheck` | Type-check the project   |

## Roles in the UI

Controls adapt to the current user's role on each list:

- **Owner** — manage the list (rename/delete) and its members; full task control.
- **Admin** — create, edit, delete and complete tasks.
- **Viewer** — view tasks and toggle their completion only.
