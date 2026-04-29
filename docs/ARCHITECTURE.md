# Daily Grid — Architecture

This document covers Information Architecture (what the app is made of and how the user moves through it) and Frontend Architecture (how the Next.js codebase is organized).

---

## 5. Information Architecture

### 5.1 Pages / routes

| Route | Auth required | Purpose |
|---|---|---|
| `/` | no | Landing page. One-line pitch, **Sign up** / **Sign in** buttons. |
| `/signup` | no | Email + password sign-up. |
| `/signin` | no | Email + password sign-in. |
| `/auth/callback` | no | Supabase auth redirect handler. |
| `/calendar` | yes | The product itself. Default month = current. Querystring `?month=YYYY-MM` for navigation. |
| `/calendar?month=YYYY-MM&day=YYYY-MM-DD` | yes | Calendar with a specific day open in the side panel (deep-linkable). |
| `/settings/tags` | yes | Manage all tags — create, rename, recolor, delete. |
| `/account` | yes | Display name, email, sign out. |

All authed routes redirect to `/signin` when unauthenticated. `/signin` and `/signup` redirect to `/calendar` when already authenticated.

### 5.2 Top-level layout

The app has **two layouts**:

**Public layout** (`/`, `/signup`, `/signin`) — centered single column, ~480px max width, brand mark, minimal chrome.

**App layout** (everything authed) — full-width with a thin top bar, calendar grid as the main canvas, optional right-side panel.

```
┌────────────────────────────────────────────────────────────┐
│ TopBar:  ⌂ Daily Grid     ‹ April 2026 ›   [Today]   👤   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│           CALENDAR GRID (7 cols × 5–6 rows)                │
│                                            ┌─────────────┐ │
│           Each cell = a day                │ SIDE PANEL  │ │
│                                            │ (when a day │ │
│                                            │  is open)   │ │
│                                            └─────────────┘ │
└────────────────────────────────────────────────────────────┘
```

### 5.3 Component inventory (MVP)

Grouped by family. Detailed visual specs live in `docs/UI_SYSTEM.md`.

**App shell**
- `AppShell` — wraps authed pages, hosts the top bar and the panel layout
- `TopBar` — brand, month nav, today button, account menu
- `AccountMenu` — display name, sign out

**Calendar**
- `CalendarGrid` — 7-col grid; renders one row per week
- `CalendarHeader` — weekday labels (Mon Tue Wed …)
- `DayCell` — single day; renders date, items, tags, status
- `DayCellEmpty` — visual variant for cells with no content
- `DayCellOutsideMonth` — muted variant for prev/next-month spillover
- `DayCellToday` — marker variant for today
- `DayCellSelected` — outline variant when a day is open in the panel

**Side panel**
- `DayPanel` — main panel container, slides in from the right
- `DayPanelHeader` — date, day-of-week, status selector, close
- `NoteEditor` — single textarea, debounced save
- `ItemList` — list of items for the day
- `Item` — single item row (text + optional checkbox)
- `ItemAddRow` — affordance to add a new item
- `TagList` — list of tag chips for the day
- `Tag` — single chip with name, color, optional remove `x`
- `TagPicker` — dropdown for picking or creating tags
- `StatusSelector` — segmented control for `none / partial / done / off`

**Forms / auth**
- `AuthForm` — shared form shell for signup/signin
- `Field` — labeled input wrapper with error state
- `Button` — primary / secondary / ghost variants

**Primitives**
- `Dialog` — mounted modal (used for confirmations only in MVP)
- `Toast` — transient feedback (e.g., "Saved")
- `EmptyState` — inline empty UI block (icon + label + optional CTA)
- `Spinner` — loading affordance

### 5.4 Calendar cell behavior

Each cell is the smallest meaningful surface in the product. It must be readable at a glance and interactive when needed.

**Layout (top to bottom)**

```
┌─────────────────────┐
│ 14   ●              │  ← date number + status dot
│                     │
│ ▢ Run 5km           │  ← up to 3 visible items
│ ▢ Read 30min        │
│ ✓ Pay rent          │
│ +2 more             │  ← overflow indicator (only when >3)
│                     │
│ [work] [health]     │  ← tag chips (max 3 visible, +N if more)
└─────────────────────┘
```

**Interactions**

- Click anywhere on the cell (except a checkbox) → opens the day in the side panel.
- Click a checkbox on an item → toggles completion in place (no panel needed).
- Hover → subtle background shift to signal interactivity.
- Cells from outside the visible month are visually faded and not interactive.

**Truncation rules**

- Item text: 1 line, ellipsis on overflow.
- Note (rendered as an item): same — 1 line, ellipsis.
- Tag chip: max 12 chars before ellipsis.
- Items shown: first 3 by `position` (creation order in MVP).

### 5.5 Side panel behavior

**Mounting and dismount**

- Mounts when `?day=YYYY-MM-DD` is present in the URL.
- Dismisses on `Esc`, on the X button, on clicking the overlay (mobile/tablet), or on navigating to a route without `day`.
- Panel state is reflected in the URL — deep-linkable, browser-back-friendly.

**Layout (desktop, ~420px wide)**

```
┌─────────────────────────────────────┐
│ Tuesday, April 14         [×]       │  Header
│ April 14, 2026                      │
│                                     │
│ Status:  [None][Partial][Done][Off] │  Status selector
│                                     │
│ ─────────────────────────────       │
│                                     │
│ Note                                │
│ ┌─────────────────────────────────┐ │  Note editor
│ │ Felt good, ran in the rain…    │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ─────────────────────────────       │
│                                     │
│ Items (3)                           │
│ ▢ Run 5km                       •   │  Item list
│ ✓ Read 30 min                   •   │
│ ▢ Pay rent                      •   │
│ + Add item                          │
│                                     │
│ ─────────────────────────────       │
│                                     │
│ Tags                                │
│ [work] [health]    + Add tag        │  Tag list
│                                     │
└─────────────────────────────────────┘
```

**Save model**

- Note: debounced 500ms.
- Item add / edit / toggle: optimistic update, server confirmed.
- Tag attach / detach: optimistic.
- Status: optimistic.

**Errors**

- A failed save shows a toast: "Couldn't save. Retrying…" — the client retries up to 2× with backoff.
- On final failure, a persistent banner appears in the panel: "Changes not saved. Check your connection."

### 5.6 Empty states

| Surface | When | What shows |
|---|---|---|
| Calendar (first ever visit) | No days have any content yet | Subtle one-line hint above the grid: *"Click any day to start."* Auto-dismisses after first edit. |
| Day cell | No items, no tags, no status, no note | Just the muted date number. |
| Day panel — note | No note yet | Empty textarea with placeholder *"Add a note for this day…"* |
| Day panel — items | No items yet | Single inline affordance *"+ Add your first item"* |
| Day panel — tags | No tags yet | *"No tags yet"* + `+ Add tag` |
| Tag picker | User has no tags at all | *"No tags yet. Create your first tag."* + name input + color swatches |
| Tags settings | User has no tags | *"You haven't created any tags. Tags help you spot patterns across the month."* + CTA |

### 5.7 Visual states (per surface)

| Surface | States it must support |
|---|---|
| `Button` | default · hover · active · focus-visible · disabled · loading |
| `DayCell` | default · hover · today · selected · outside-month · empty · has-content |
| `Item` | default · completed · editing · saving · error |
| `Tag` (chip) | default · removable-hover · being-added |
| `NoteEditor` | empty · typing · saved (transient) · save-failed |
| `DayPanel` | closed · opening · open · closing · save-error-banner |
| `AuthForm` | idle · submitting · field-error · server-error |

All states are documented visually in `docs/UI_SYSTEM.md`.

---

## 7. Frontend Architecture

### 7.1 Stack and conventions

- **Next.js 14+** (App Router), TypeScript, React Server Components where useful.
- **Tailwind CSS** for styling. Tokens defined in `tailwind.config.ts` and mirrored from `design-system/tokens.json` (kept in sync manually for MVP).
- **Supabase JS** (`@supabase/supabase-js` + `@supabase/ssr`) for auth and data.
- **No global state library in MVP.** Server Components fetch on the server; Client Components manage local UI state with `useState` / `useReducer` and call Supabase directly when needed for mutations.
- **TanStack Query (React Query)** is intentionally deferred — added only if real-time syncing or complex caching becomes painful. *Decision flagged in `docs/decisions.md` once we hit that point.*

### 7.2 Folder structure

```
/
├── app/                          ← Next.js App Router
│   ├── layout.tsx                ← root layout (fonts, providers)
│   ├── page.tsx                  ← landing page
│   ├── (auth)/
│   │   ├── signin/page.tsx
│   │   ├── signup/page.tsx
│   │   └── callback/route.ts     ← Supabase auth callback
│   ├── (app)/                    ← group: requires auth
│   │   ├── layout.tsx            ← AppShell (top bar + panel mount)
│   │   ├── calendar/page.tsx     ← month view
│   │   ├── settings/
│   │   │   └── tags/page.tsx
│   │   └── account/page.tsx
│   ├── api/                      ← (only if a route handler is required)
│   └── globals.css
│
├── components/
│   ├── calendar/
│   │   ├── CalendarGrid.tsx
│   │   ├── CalendarHeader.tsx
│   │   ├── DayCell.tsx
│   │   └── DayCellOverflow.tsx
│   ├── day-panel/
│   │   ├── DayPanel.tsx
│   │   ├── DayPanelHeader.tsx
│   │   ├── NoteEditor.tsx
│   │   ├── ItemList.tsx
│   │   ├── Item.tsx
│   │   ├── TagList.tsx
│   │   ├── TagPicker.tsx
│   │   └── StatusSelector.tsx
│   ├── auth/
│   │   ├── AuthForm.tsx
│   │   └── SignOutButton.tsx
│   ├── shell/
│   │   ├── AppShell.tsx
│   │   ├── TopBar.tsx
│   │   └── AccountMenu.tsx
│   └── ui/                       ← primitives
│       ├── Button.tsx
│       ├── Field.tsx
│       ├── Dialog.tsx
│       ├── Toast.tsx
│       ├── EmptyState.tsx
│       └── Spinner.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             ← browser client
│   │   ├── server.ts             ← server client (Server Components)
│   │   └── middleware.ts         ← cookie-bridging helper
│   ├── data/                     ← typed data-access functions
│   │   ├── days.ts
│   │   ├── items.ts
│   │   ├── tags.ts
│   │   └── profiles.ts
│   ├── date.ts                   ← date utilities (month grid, formatting)
│   └── types.ts                  ← shared TS types mirroring DB rows
│
├── middleware.ts                 ← Next.js middleware (auth-gated routes)
│
├── design-system/
│   ├── tokens.json               ← single source for color, spacing, type
│   └── components/
│       └── index.md              ← component catalog (CLAUDE.md requires this)
│
├── docs/                         ← product & architecture docs
├── supabase/
│   ├── schema.sql
│   └── seed.sql                  ← (optional) sample data for dev
│
├── public/
│   └── favicon.svg
│
├── .env.example
├── .env.local                    ← gitignored
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

### 7.3 Routing principles

- **Route groups** `(auth)` and `(app)` separate the public and authed shells without affecting URLs.
- **Side panel via URL** — `?day=YYYY-MM-DD` is the source of truth. The panel reads it. No separate panel state.
- **Month via URL** — `?month=YYYY-MM` makes navigation deep-linkable and back-button-friendly.
- **Middleware** — `middleware.ts` checks auth on `(app)` routes and redirects to `/signin` when missing.

### 7.4 Data fetching strategy

| Where | How |
|---|---|
| Calendar page (initial month) | **Server Component** fetches the month's `days` + their `items` + their `tags` in one trip via `lib/data/days.ts`. Renders the grid statically with that data. |
| Side panel content | **Server Component** for first paint when the URL contains `day=…`. Mutations happen client-side. |
| Mutations (add note, toggle item, attach tag) | **Client Component** calls Supabase directly with the browser client. Optimistic UI, server confirms. |
| Auth | Server-side via `@supabase/ssr` cookie helper. |

**Why direct Supabase from client mutations and not API routes?** Supabase RLS already enforces security at the row level. Adding an API layer in MVP is duplication. If we add validation logic later, we promote those endpoints to route handlers.

### 7.5 State management

- **URL state** — current month, selected day. Source of truth.
- **Server state** — fetched on the server for SSR; refetched after mutations via `router.refresh()`.
- **Local UI state** — `useState` inside Client Components (e.g., open dropdowns, focused inputs).
- **No global store in MVP.**

### 7.6 Supabase client setup

Three flavors of client, each in `lib/supabase/`:

- `client.ts` → `createBrowserClient` for use in `'use client'` components.
- `server.ts` → `createServerClient` for use in Server Components and route handlers, reading auth from cookies.
- `middleware.ts` → helper used inside `middleware.ts` to refresh sessions and pass cookies through.

**Pattern.** Components never import `@supabase/supabase-js` directly — they import from `lib/supabase/*` so the auth wiring is consistent and testable.

### 7.7 Environment variables

| Var | Used by | Public? | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client + server | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server | yes | Anon key — safe in browser, RLS protects data |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | **no** | Used only for admin scripts (e.g., seeding). Never imported in any file under `app/` or `components/`. |
| `NEXT_PUBLIC_SITE_URL` | client | yes | Used for auth redirect URLs (e.g., `https://daily-grid.vercel.app`) |

`.env.example` is committed to the repo. `.env.local` is gitignored.

### 7.8 Error handling

- **Auth errors** — surfaced inline on the auth forms.
- **Mutation errors** — toast + retry. Persistent banner in the side panel after final failure.
- **Server fetch errors** — Next.js `error.tsx` boundary at the `(app)/` segment shows a friendly retry screen. `not-found.tsx` for unknown routes.

### 7.9 Performance principles

- Calendar page stays a Server Component. Client islands are small (`Item`, `NoteEditor`, `TagPicker`, `StatusSelector`).
- Tailwind purges unused CSS at build time.
- Images are SVG-only in MVP (no photography).
- One DB roundtrip per page load by joining `days` + `items` + `day_tags` + `tags` server-side.

### 7.10 Accessibility

- All interactive elements reachable by keyboard.
- Focus ring visible on every focusable element (Tailwind `focus-visible:ring-2`).
- Side panel implements a focus trap when open and restores focus to the originating cell on close.
- Color contrast ≥ 4.5:1 for text, ≥ 3:1 for UI elements (per `SPEC.md` and CLAUDE.md `Stack-Specific Rules`).

---

## Open architecture questions

- `❓ NEEDS DECISION` — Server Components vs. a single Client Component for the grid? Recommendation: Server Component shell + small client islands (current plan). Revisit if hydration cost becomes noticeable.
- `❓ NEEDS DECISION` — Use `@supabase/ssr` (recommended, modern) or `@supabase/auth-helpers-nextjs` (older)? Recommendation: `@supabase/ssr`.
- `🔁 ASSUMPTION` — Tags are day-level only in MVP. If feedback says "I want to tag a single item," we promote tags to items in v2 via the existing `tags` table + a new `item_tags` join. Schema is forward-compatible by design — see `docs/DATABASE.md` § *Future scalability*.
