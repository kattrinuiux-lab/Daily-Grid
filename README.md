# Daily Grid

A flexible monthly calendar where every day is a small workspace. Capture notes, checklist items, tasks, and tags on each day — then look back at the month to see your patterns.

Daily Grid is not an event calendar. It is a structured journal in calendar form, designed for people who want to **see and analyze** how their month actually went, not just what was scheduled.

---

## Status

Pre-MVP. Foundation and architecture documented. Implementation begins after plan approval.

---

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Next.js (App Router, React) |
| Styling | Tailwind CSS |
| Database & Auth | Supabase (Postgres + Auth + Row Level Security) |
| Hosting | Vercel |
| Source control | GitHub |
| Language | TypeScript |

---

## What's in this repo

| Path | Purpose |
|---|---|
| `README.md` | This file — the orientation page |
| `docs/PRODUCT.md` | Product definition, MVP scope, user stories, user flows |
| `docs/ARCHITECTURE.md` | Information architecture + frontend (Next.js) architecture |
| `docs/DATABASE.md` | Supabase data model, relationships, indexes, scalability notes |
| `docs/UI_SYSTEM.md` | Visual system — color, type, spacing, component states |
| `docs/ROADMAP.md` | Phased build plan, Phase 1 → Phase 7 |
| `docs/DEV_SETUP.md` | Step-by-step setup for Next.js, Supabase, GitHub, Vercel |
| `supabase/schema.sql` | DDL to create the MVP database schema |
| `CLAUDE.md` | Operating rules for the Claude design co-pilot used to build this |

---

## Quick start

> Full instructions live in [`docs/DEV_SETUP.md`](docs/DEV_SETUP.md). Below is the short version for someone who has the repo set up.

```bash
# 1. Clone
git clone https://github.com/<your-username>/daily-grid.git
cd daily-grid

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY

# 4. Run the dev server
npm run dev
# Open http://localhost:3000
```

If you have not set up Supabase or GitHub yet, start at [`docs/DEV_SETUP.md`](docs/DEV_SETUP.md) instead — it walks you through every step from zero.

---

## Documentation map

If you are new to the project, read in this order:

1. [`docs/PRODUCT.md`](docs/PRODUCT.md) — what we are building and why
2. [`docs/ROADMAP.md`](docs/ROADMAP.md) — how the build is sequenced
3. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how the frontend is organized
4. [`docs/DATABASE.md`](docs/DATABASE.md) — how the data is modeled
5. [`docs/UI_SYSTEM.md`](docs/UI_SYSTEM.md) — how it looks and feels
6. [`docs/DEV_SETUP.md`](docs/DEV_SETUP.md) — how to run it

---

## Contributing

This is a personal pet project. Issues and pull requests are welcome but not actively solicited.

## License

MIT (planned). License file will be added at v0.1.0.
