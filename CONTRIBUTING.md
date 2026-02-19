# Contributing to DOUBLES

Thanks for wanting to contribute. This is a side project built by friends — everyone's welcome to pick a task and ship it.

## Getting Started

1. Fork the repo
2. Clone your fork
3. Install dependencies: `npm install`
4. Copy `.env.local.example` to `.env.local` and add your keys
5. (Optional) Set up Supabase — run `supabase/schema.sql` in the SQL Editor. Without it, votes fall back to localStorage.
6. Run the dev server: `npm run dev`
7. Create a branch for your work
8. Make your changes
9. Submit a PR

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/). Every commit message must follow this format:

```
type(scope): short description

optional body

optional footer
```

### Types

| Type       | When to use                                      |
| ---------- | ------------------------------------------------ |
| `feat`     | New feature or functionality                     |
| `fix`      | Bug fix                                          |
| `docs`     | Documentation only changes                       |
| `style`    | Code formatting, no logic change                 |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf`     | Performance improvement                          |
| `test`     | Adding or updating tests                         |
| `chore`    | Build process, dependencies, tooling             |
| `ci`       | CI/CD configuration changes                      |

### Scopes

Use the area of the codebase you're touching:

- `ui` — components, styling, layout
- `data` — categories, items, mock data
- `auth` — authentication, login
- `api` — API routes, AI chat
- `docs` — documentation, README, CONTRIBUTING
- `config` — next.config, tailwind, eslint, etc.

### Examples

```
feat(ui): add dark mode toggle to navbar
fix(auth): handle expired session redirect
docs(readme): update setup instructions
feat(data): add prediction markets category
chore(config): update tailwind to v4
refactor(ui): extract Logo component from navbar
```

## Branch Naming

```
type/short-description
```

Examples:
- `feat/dark-mode`
- `fix/vote-button-auth`
- `docs/contributing-guide`
- `feat/new-category-cars`

## Pull Requests

- **One PR per feature/fix.** Don't bundle unrelated changes.
- **Write a clear description.** What does this PR do? Why?
- **Include screenshots** if you changed anything visual.
- **Keep PRs small.** Easier to review, faster to merge.
- **Make sure the build passes.** Run `npm run build` before pushing.

## What to Work On

Check the GitHub Issues for tasks labeled:
- `good first issue` — great for newcomers
- `help wanted` — we need help with these
- `category` — adding new categories or items
- `ui` — design and frontend work
- `api` — backend and API work

### Easy Contributions

- **Add a new category** — add data in `src/lib/data.ts`, add icon mapping in `category-card.tsx` and `[slug]/page.tsx`
- **Improve descriptions** — make item descriptions more human and less spec-sheet
- **Fix mobile issues** — test on small screens, fix layout problems
- **Add items to existing categories** — more contenders = better rankings

### Bigger Contributions

- **Database integration** — replace localStorage with Supabase/Postgres
- **Server-side voting** — tie votes to user accounts
- **Public API** — build the `/api/best-two` endpoint
- **Real data scraping** — pull specs and reviews from real sources

## Code Style

- We use TypeScript. Type your stuff.
- We use Tailwind CSS. No custom CSS unless absolutely necessary.
- We use shadcn/ui components. Check what's available before building from scratch.
- Components go in `src/components/`. Pages go in `src/app/`.
- Keep files small and focused. One component per file.
- No comments that just describe what code does. Comments explain *why*, not *what*.

## Git Hooks (Husky)

When you run `npm install`, Husky sets up git hooks automatically:

- **commit-msg** — validates your commit message follows conventional commits. Bad format = rejected.
- **pre-commit** — runs TypeScript type checking. Type errors = rejected.

If your commit gets rejected, read the error message — it tells you exactly what's wrong.

## Adding a New Debate

We call them "debates" in the UI (not "categories"). To add one:

1. Open `src/lib/data.ts`
2. Add a new entry to the `categories` array following the existing pattern
3. Choose a [Lucide icon](https://lucide.dev/icons) name for the `icon` field
4. Add at least 6 items with realistic vote counts, descriptions, and strengths
5. Add the icon import to `src/components/category-card.tsx` and `src/app/category/[slug]/page.tsx` in their `iconMap` objects
6. Run `npm run build` to make sure everything compiles
7. Test the new debate page at `/category/your-slug`

## Questions?

Open an issue. We'll get back to you.
