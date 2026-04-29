# Daily Grid — Development Setup

This is the **start-from-zero** setup guide. It assumes you have a Mac and that you have not built a Next.js + Supabase app before. Every step is explicit. Where a step would be obvious to an experienced developer, I have left the explanation in anyway.

> Heads up: this is the *Phase 1* setup — it gets the empty app online. Building the actual product happens in Phases 2–7 of `docs/ROADMAP.md`.

---

## 10. Development Setup — step by step

### 10.0 Prerequisites

You will need:

| Tool | Why | How to check |
|---|---|---|
| **Node.js 20 or newer** | Next.js needs it | Run `node --version`. If `v20.x.x` or higher, you're good. |
| **npm** | Comes with Node | `npm --version` |
| **Git** | Source control | `git --version` |
| **A GitHub account** | Hosting the code | github.com |
| **A Supabase account** | Database + auth | supabase.com (free tier is fine) |
| **A Vercel account** | Deployment | vercel.com (sign in with GitHub) |
| **A code editor** | Writing code | VS Code or Cursor recommended |

If you don't have Node, install it via [nvm](https://github.com/nvm-sh/nvm):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
# restart your terminal, then:
nvm install 20
nvm use 20
```

---

### 10.1 Create the Next.js app

Pick the folder where you want the project to live. Then:

```bash
npx create-next-app@latest daily-grid \
  --typescript \
  --tailwind \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --eslint
```

When prompted:

- *"Would you like to use Turbopack for next dev?"* → **Yes** (faster dev server)
- *"Would you like to customize the default import alias?"* → **No** (we set it via the flag)

Then enter the folder:

```bash
cd daily-grid
```

Run it once to confirm everything works:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see the default Next.js page. Stop the server (`Ctrl+C`).

**What just happened.** `create-next-app` scaffolded a TypeScript Next.js project with Tailwind CSS pre-wired, the App Router (`/app` folder), ESLint, and the `@` import alias. This is our foundation.

---

### 10.2 Initialize git and push to GitHub

Even though `create-next-app` initializes a git repo locally, it doesn't push anywhere yet. Let's connect it to GitHub.

**On github.com:**

1. Go to [github.com/new](https://github.com/new).
2. Repository name: `daily-grid`.
3. Visibility: **Private** to start (you can flip to Public when you're proud of it).
4. **Do not** initialize with a README, .gitignore, or license — we already have those locally.
5. Click **Create repository**.

GitHub now shows you instructions. Use the "push an existing repository" block:

```bash
git remote add origin https://github.com/<your-username>/daily-grid.git
git branch -M main
git push -u origin main
```

Refresh the GitHub page — you should see your code.

**What just happened.** Your local repo now has a remote called `origin` pointing at GitHub. `git push` syncs your commits there. From now on, `git push` pushes to GitHub.

---

### 10.3 Create the Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard).
2. Click **New project**.
3. Name: `daily-grid`. Database password: generate a strong one and **save it in a password manager** — you may not need it often, but losing it is annoying.
4. Region: closest to you (e.g., `eu-central-1` for EU users).
5. Pricing plan: **Free** (it's enough for MVP).
6. Click **Create new project** and wait ~2 minutes.

Once the project is ready, find:

- **Project URL** — Settings → API → "Project URL" (looks like `https://xxxx.supabase.co`)
- **Anon public key** — Settings → API → "Project API keys" → `anon public`

You'll paste both of these into your local environment in step 10.5.

---

### 10.4 Apply the database schema

1. In the Supabase dashboard, open **SQL Editor** (left sidebar).
2. Click **New query**.
3. Open `supabase/schema.sql` from this repo. Copy its entire contents.
4. Paste into the SQL Editor.
5. Click **Run** (or `Cmd+Enter`).

You should see a "Success" toast. If you see errors, read them — usually it's a missing extension or a typo if you modified the file.

**Verify it worked.** Open **Table Editor** (left sidebar). You should see five tables: `profiles`, `days`, `items`, `tags`, `day_tags`. Click each one and confirm the columns match `docs/DATABASE.md`.

**Verify RLS is on.** Each table has a small shield icon next to its name in the table list. If RLS is enabled, the shield is filled. All five should be filled.

**Test the new-user trigger.** Open **Authentication → Users → Add user → Create new user**. Enter a test email and password. After creation, open the **Table Editor → profiles** — there should be a new row with the same `id` as the user you just created. If it's there, the trigger works. Delete the test user once verified (Authentication → Users → ⋮ → Delete user) — the cascade will remove the profile row too.

---

### 10.5 Add environment variables locally

In the project root, create two files.

**`.env.example`** (commit this to git so others know what's needed):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**`.env.local`** (do NOT commit this — it has your real keys):

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Replace the `YOUR-…` placeholders with the values from step 10.3.

Confirm `.env.local` is in `.gitignore`. The default Next.js `.gitignore` already contains it — verify by opening `.gitignore` and looking for `.env*.local` near the bottom.

**Why `NEXT_PUBLIC_` prefix.** Next.js only exposes env vars to the browser when they start with `NEXT_PUBLIC_`. The Supabase URL and anon key are safe in the browser because RLS protects the data. The service role key (which we are NOT using in the app) would *not* get this prefix.

---

### 10.6 Install Supabase client libraries

```bash
npm install @supabase/supabase-js @supabase/ssr
```

These two packages give you:

- `@supabase/supabase-js` — the core client.
- `@supabase/ssr` — helpers for using Supabase with Next.js Server Components and middleware.

You'll use these to implement `lib/supabase/*` in Phase 3 of the roadmap.

---

### 10.7 Run the app locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The default Next.js page is fine for now — actual product UI shows up in Phase 2.

To stop the server: `Ctrl+C` in the terminal.

To run the build that Vercel will run:

```bash
npm run build
npm start
```

If `build` fails, fix the errors before pushing — Vercel will fail the same way.

---

### 10.8 Connect Vercel for automatic deploys

1. Go to [vercel.com/new](https://vercel.com/new).
2. Click **Import Git Repository**. If this is your first time, authorize Vercel to access your GitHub.
3. Find `daily-grid` in the list and click **Import**.
4. **Framework preset:** Next.js (auto-detected).
5. **Root directory:** leave default.
6. **Environment variables** — add the three from `.env.local`. Click **Add Another** for each:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key
   - `NEXT_PUBLIC_SITE_URL` = leave empty for now; we'll fill it after the first deploy
7. Click **Deploy**. Wait ~2 minutes.

After it finishes, Vercel shows a confetti screen and a URL like `https://daily-grid-xxx.vercel.app`. Open it. The Next.js default page should show.

**Update `NEXT_PUBLIC_SITE_URL`.** Back in Vercel → Project → Settings → Environment Variables, set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g., `https://daily-grid.vercel.app`). Then redeploy: Deployments → ⋮ on the latest deployment → **Redeploy**.

**Update Supabase auth redirect URLs.** Supabase needs to know which URLs are allowed to handle auth callbacks. In Supabase → Authentication → URL Configuration:

- **Site URL:** your production URL (`https://daily-grid.vercel.app`)
- **Redirect URLs:** add both `http://localhost:3000/auth/callback` and `https://daily-grid.vercel.app/auth/callback`

Save.

**From now on:** every `git push` to `main` triggers a new production deploy. Every push to a non-main branch creates a preview deploy with its own URL.

---

### 10.9 Daily workflow (once setup is done)

```bash
# 1. Pull latest
git pull

# 2. Create a feature branch
git checkout -b feat/calendar-grid

# 3. Run dev server
npm run dev

# 4. Make changes. Commit often.
git add .
git commit -m "feat(calendar): add DayCell hover state"

# 5. Push the branch
git push -u origin feat/calendar-grid

# 6. Open a PR on GitHub. Vercel will give you a preview URL automatically.
# 7. When the branch is good, merge to main. Production redeploys.
```

**Commit message convention.** Use Conventional Commits — `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`. It's optional but it makes the git log readable.

---

### 10.10 Common problems

| Problem | Fix |
|---|---|
| `npm run dev` fails with "Cannot find module" | Run `npm install`. |
| Tailwind classes don't apply | Confirm `tailwind.config.ts` `content` paths include `./app/**/*.{ts,tsx}` and `./components/**/*.{ts,tsx}`. |
| Supabase calls return 401 / no data | RLS is enabled but you're not signed in (or the JWT didn't reach the server). Check `lib/supabase/server.ts` and the cookie flow. |
| Auth callback redirects to localhost in production | `NEXT_PUBLIC_SITE_URL` isn't set in Vercel, or Supabase redirect URLs don't include the production URL. |
| `gen_random_uuid()` doesn't exist | The `pgcrypto` extension is missing. The schema enables it, but if you ran the schema before that line, run `create extension if not exists "pgcrypto";` and re-run. |
| Vercel build fails on push | Run `npm run build` locally to reproduce. Often a TypeScript error or missing env var. |

---

### 10.11 Where to go next

Once everything in this guide works (you can run the app locally, you can push to GitHub, Vercel auto-deploys), you have completed **Phase 1** of `docs/ROADMAP.md`.

Next is **Phase 2 — UI skeleton**. Open `docs/ROADMAP.md` for the task list.

---

## Open setup questions

- `❓ NEEDS DECISION` — Use Supabase CLI for local development (with a local Postgres) or just use the cloud Supabase project for everything? Recommendation for a personal MVP: use the cloud project directly. Adopt the CLI only if you start working offline often or need migrations to be auditable.
- `🔁 ASSUMPTION` — Free Supabase tier is sufficient (50K monthly active users, 500MB database). If you cross those, you'll know — Supabase emails you well in advance.
