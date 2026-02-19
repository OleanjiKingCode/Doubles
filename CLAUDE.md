# DOUBLES — Context for AI

This file helps AI assistants (Claude, GPT, Copilot, Cursor, etc.) understand what this project is, how it works, and how to contribute to it properly.

## What Is Doubles

Doubles is a decision compression engine. The internet has too many options for everything — AI models, cars, anime, football GOATs, TV shows, blockchains, social media platforms, prediction markets. Doubles compresses every debate down to **two options** through community voting.

**Humans vote. AI consume.**

- Humans browse debates, vote for what they like (50 votes per day, authenticated via Google or X), and the top two rise.
- AI agents will eventually call the Doubles API to get the top two in any category instead of scraping the internet, saving tokens and time.

## Core Concept

Every debate has multiple contenders but only TWO matter. The community decides which two through votes. This isn't a comparison engine with specs and filters — it's pure preference signal from real humans.

Examples of debates:
- AI Models: GPT-4o vs Claude 3.5 Sonnet (with Gemini, Llama, DeepSeek as runners up)
- Football GOAT: Messi vs Ronaldo (with R9, Maradona, Pelé as runners up)
- Big Three: the debate isn't "which anime is best" — it's "which TRIO of anime IS the Big Three" (One Piece/Naruto/Bleach vs Dragon Ball Z/One Piece/Naruto vs new gen JJK/Demon Slayer/Chainsaw Man)

## Tech Stack

- **Next.js 15** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** + **shadcn/ui** (black and white theme, dark/light mode via next-themes)
- **NextAuth v5** (Google + X/Twitter OAuth, Supabase adapter)
- **Supabase** (Postgres database for users, votes, accounts — with localStorage fallback when not configured)
- **Vercel AI SDK** + **Groq** (Llama 3.3 70B for the AI chat assistant, free tier)
- **Husky** (git hooks enforcing conventional commits)

## Project Structure

```
src/
  auth.ts                    — NextAuth config (Google + X, Supabase adapter)
  app/
    page.tsx                 — Homepage (hero, ticker, debate cards, how-it-works, coming-soon, footer)
    layout.tsx               — Root layout (fonts, theme provider, session provider)
    login/page.tsx           — Sign in page (Google + X buttons)
    not-found.tsx            — 404 page
    category/[slug]/page.tsx — Debate detail page (top 2 display, runners up, voting)
    api/
      auth/[...nextauth]/    — NextAuth API routes
      chat/route.ts          — Groq AI chat endpoint
      vote/route.ts          — Vote API (POST to vote, GET to read counts)
  components/
    providers.tsx            — SessionProvider + ThemeProvider wrapper
    navbar.tsx               — Logo + theme toggle + auth button (no nav links)
    logo.tsx                 — SVG logo (two shapes split at top, joined at bottom)
    theme-toggle.tsx         — Dark/light mode toggle
    hero.tsx                 — Split layout: headline left, visual boxes right
    ticker.tsx               — Scrolling marquee of current matchups
    category-card.tsx        — Debate summary card with progress bars
    doubles-display.tsx      — Top 2 side-by-side (A vs B) with vote buttons
    vote-button.tsx          — Auth-gated voting (Supabase API or localStorage fallback)
    how-it-works.tsx         — "For Humans" / "For AI Agents" explanation
    coming-soon.tsx          — API preview section
    ai-chat.tsx              — Slide-out AI chat drawer (Groq)
    footer.tsx               — Minimal footer with logo
    ui/                      — shadcn/ui components (Button, Card, Sheet, Badge, etc.)
  lib/
    data.ts                  — All debate data (categories array + helper functions)
    supabase.ts              — Supabase client (graceful when not configured)
    utils.ts                 — cn() utility for classnames
supabase/
  schema.sql                 — Database schema (run in Supabase SQL Editor)
```

## Data Model

Debates are defined in `src/lib/data.ts` as a `categories` array. Each category has:
- `slug` — URL path (`/category/[slug]`)
- `name` — display name
- `description` — one-liner shown on the debate page
- `icon` — Lucide icon name (must be added to iconMap in category-card.tsx and [slug]/page.tsx)
- `items[]` — contenders, each with id, name, category, description, votes (mock seed count), strengths[]

The `getTopTwo()` function sorts by votes and returns the top 2. `getRunnersUp()` returns the rest.

When Supabase is configured, real votes are stored in the `votes` table and aggregated via the `vote_counts` view. The mock vote counts in data.ts serve as seed data / display fallback.

## Design Principles

- **Black and white** with dark mode support. All colors use CSS variable tokens (bg-background, text-foreground, bg-primary, etc.) — never hardcode colors.
- **Buttons are sharp/normal** — no squiggly borders on buttons or cards.
- **The logo** is the only element with an organic shape — two SVG strokes that split at the top and join at the bottom.
- **Font stack**: Space Mono (headings, mono text) + DM Sans (body).
- The word "categories" is avoided in the UI — we call them **"debates"**.
- No "winners" language. Options are labeled **A** and **B**, not #1 and #2.
- "Humans vote. AI consume." appears as a big statement only on the homepage, not every page.

## Commit Convention

All commits must follow conventional commits (enforced by Husky git hook):

```
type(scope): description
```

Types: feat, fix, docs, style, refactor, perf, test, chore, ci
Scopes: ui, data, auth, api, docs, config

## How to Add a New Debate

1. Add entry to `categories` array in `src/lib/data.ts`
2. Add icon import to `src/components/category-card.tsx` and `src/app/category/[slug]/page.tsx` iconMap objects
3. Run `npm run build` to verify
4. The page auto-generates at `/category/your-slug`

## Important Notes

- The app gracefully degrades: no Supabase = localStorage votes, no auth keys = "Sign in" buttons, no Groq key = chat shows error
- The AI chat system prompt forces exactly 2 recommendations, always
- Vote limit is 50 per day per user
- Each user can only vote once per item (enforced by unique constraint in DB, or by localStorage key)
