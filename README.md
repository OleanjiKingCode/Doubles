# DOUBLES

> The internet gives you 1000 options. We give you two.

[![MIT License](https://img.shields.io/badge/license-MIT-black)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-black)](CONTRIBUTING.md)
[![Conventional Commits](https://img.shields.io/badge/commits-conventional-black)](https://www.conventionalcommits.org/)

**[The Story](#the-story)** / **[What Is This](#what-is-this)** / **[Get Started](#getting-started)** / **[Contribute](#contributing)** / **[Add a Debate](#adding-a-new-debate)** / **[Tech Stack](#tech-stack)**

---

## The Story

This is an open source project. Anyone can contribute. Here's why it exists.

I was in a car the other day trying to compare gas vs electric vs hybrid and I was like *ughhhhh too many versions of everything*. So yeah, I vibe-coded an app — so that AIs can know what we actually like, because most of the time we have too many options and we don't know what to choose.

Like Ronaldo vs Messi. Or Breaking Bad vs GOT (I choose GOT). Or is Goku in the Big Three or not (he's not, but HE IS GOKU). But that's besides the point.

We have TOO MANY OPTIONS. And I would like to at least try to minimise this so that when the singularity happens, these AIs know what we actually like — because it might change.

Preferences aren't static. What's popular today might not be tomorrow. If we're building a future where AI agents make decisions on our behalf, they should at least have access to what humans actually care about **right now** — not what some blog post from 2019 says.

So the idea is simple: compress every debate down to **two**. The community votes. The signal rises. AIs consume it. And even if AI agents don't need it yet — *we* can use it to finally settle these arguments ourselves.

That's Doubles.

---

## What Is This

A decision compression engine. **Humans vote. AI consume.**

We take every overwhelming debate — AI models, the Big Three, football GOATs, TV shows, cars, prediction markets, social media, blockchains — and compress them down to two.

- **For humans** — browse debates, see the current top two, cast your votes (50/day, sign in with Google or X). No spec sheets. No comparison tables. Just vote for what you actually like.
- **For AI agents** — one API call, two results. Human-validated signal without burning 10,000 tokens on research. *(Coming soon)*
- **For settling debates** — Ronaldo or Messi? Which trio is the real Big Three? Now there's a definitive answer backed by real votes.

### Current Debates

- **AI Models** — GPT-4o, Claude, Gemini, Llama, DeepSeek, Mistral, Grok
- **Big Three** — Which trio IS the Big Three? (OP/Naruto/Bleach vs DBZ/OP/Naruto vs new gen JJK/DS/CSM and more)
- **Football GOAT** — Messi, Ronaldo, R9, Maradona, Pelé, Zidane
- **TV Shows** — Game of Thrones, Breaking Bad, The Wire, Sopranos, Better Call Saul, Stranger Things
- **Cars** — Tesla Model 3, Toyota Camry Hybrid, BMW i4, Honda Civic, Rivian R1S, Mustang Mach-E
- **Prediction Markets** — Polymarket, Kalshi, Metaculus, Manifold, Augur, Drift BET
- **Social Media** — YouTube, X, TikTok, Instagram, Bluesky, Threads
- **Best Blockchain** — Ethereum, Solana, Bitcoin, Base, Arbitrum, Avalanche, Sui

Want to add a new debate? [Open an issue](../../issues/new?template=new-category.md) or just edit `src/lib/data.ts` and PR it.

---

## Getting Started

```bash
git clone https://github.com/your-username/doubles.git
cd doubles
npm install
cp .env.local.example .env.local
# Add your API keys (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Key | What | Where to get it (free) |
|-----|------|------------------------|
| `GROQ_API_KEY` | AI chat | [console.groq.com](https://console.groq.com) |
| `AUTH_SECRET` | Session encryption | Run `npx auth secret` |
| `AUTH_GOOGLE_ID/SECRET` | Google login | See below |
| `AUTH_TWITTER_ID/SECRET` | X login | See below |
| `NEXT_PUBLIC_SUPABASE_URL` | Database URL | [supabase.com](https://supabase.com) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public key | Supabase dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Server key | Supabase dashboard > Settings > API |

The app works without Supabase (votes fall back to localStorage). Without auth keys, vote buttons show "Sign in".

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project (or use an existing one)
3. Go to **APIs & Services > Credentials > Create Credentials > OAuth Client ID**
4. Application type: **Web application**
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy the Client ID and Client Secret to your `.env.local`

### X (Twitter) OAuth Setup

1. Go to [X Developer Portal](https://developer.x.com/en/portal/dashboard)
2. Create a new app
3. Enable **OAuth 2.0** in User authentication settings
4. Set callback URL to: `http://localhost:3000/api/auth/callback/twitter`
5. Copy the Client ID and Client Secret to your `.env.local`

### Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **Project Settings > API** — copy the URL, anon key, and service role key
3. Go to **SQL Editor** and run the schema from [`supabase/schema.sql`](supabase/schema.sql)
4. That's it — votes are now stored in the database tied to user accounts

---

## Contributing

This is a side project built by friends. Everyone's welcome. Read the full guide in [CONTRIBUTING.md](CONTRIBUTING.md).

Quick version:

```bash
# 1. Fork & clone
# 2. Install
npm install

# 3. Create a branch
git checkout -b feat/your-thing

# 4. Make changes, commit with conventional commits
git commit -m "feat(data): add cars debate"

# 5. Push & open a PR
git push origin feat/your-thing
```

Husky will enforce commit conventions automatically. If your commit message doesn't follow the format, it won't go through.

### Commit Format

```
type(scope): description
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`

Scopes: `ui`, `data`, `auth`, `api`, `docs`, `config`

### Easy First Contributions

- **Add a new debate** — edit `src/lib/data.ts`, add icon mapping, PR it
- **Improve descriptions** — make them more human, less spec-sheet
- **Fix mobile issues** — test on small screens
- **Report bugs** — open an issue
- **Suggest new debates** — [use the template](../../issues/new?template=new-category.md)

---

## Adding a New Debate

1. Open `src/lib/data.ts`
2. Add an entry to the `categories` array (we call them "debates" in the UI)
3. Pick a [Lucide icon](https://lucide.dev/icons) for the `icon` field
4. Add 6+ items with vote counts, descriptions, and strengths
5. Add the icon import to `category-card.tsx` and `[slug]/page.tsx`
6. `npm run build` to verify
7. Test at `/category/your-slug`
8. PR it

---

## Tech Stack

- **Next.js 15** — App Router, RSC, Turbopack
- **Tailwind CSS v4** + **shadcn/ui** — B&W + dark mode
- **NextAuth v5** — Google + X auth
- **Vercel AI SDK** + **Groq** — Llama 3.3 70B (free)
- **next-themes** — dark/light toggle
- **Supabase** — Postgres database, auth adapter, vote storage
- **Husky** — enforced commit conventions

---

## Roadmap

- [x] Database (Supabase/Postgres)
- [x] Server-side voting tied to user accounts
- [ ] Public API: `GET /api/best-two?debate=ai-models`
- [ ] Real-time vote updates
- [ ] More debates (headphones, streaming services, laptops, phones...)
- [ ] AI agent integration layer
- [ ] Embeddable widgets

---

## License

MIT — do whatever you want with it.
