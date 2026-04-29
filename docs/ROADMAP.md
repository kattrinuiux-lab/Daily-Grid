# Daily Grid — Implementation Roadmap

This document breaks the build into seven phases. Each phase has a clear goal, scoped tasks, an exit criterion, and an estimated effort range. Phases are ordered for *cumulative working software* — every phase ends with something runnable, even if incomplete.

> Effort ranges assume working in focused sessions, not full days. They are anchors, not commitments.

---

## Phase 1 — Project setup

**Goal.** A blank Next.js + Tailwind + TypeScript app runs locally, lives on GitHub, and deploys automatically to Vercel. No product features yet.

**Tasks**

1. Create a fresh Next.js 14 app with App Router, TypeScript, and Tailwind via `npx create-next-app@latest`.
2. Initialize git and push to a new GitHub repo named `daily-grid`.
3. Create `.env.example` and `.env.local`. Add `.env.local` to `.gitignore`.
4. Connect the repo to a new Vercel project. Set up auto-deploy on push to `main`.
5. Add a basic landing page at `/` (single line: "Daily Grid — coming soon").
6. Confirm the deploy URL serves the landing page.
7. Lock the Node version in `.nvmrc` (e.g., `20`).
8. Add the `design-system/tokens.json` file from `docs/UI_SYSTEM.md` § 8.14.
9. Wire `tailwind.config.ts` to use the tokens (colors, radii, spacing, type family).

**Exit criterion.** Public Vercel URL renders the landing page. The repo is the canonical source — no local-only files matter.

**Estimated effort.** 2–4 hours.

---

## Phase 2 — UI skeleton

**Goal.** A clickable but data-less version of the calendar. Static dummy data. Looks right. No backend yet.

**Tasks**

1. Build the `AppShell`, `TopBar`, and an empty `(app)/calendar/page.tsx`.
2. Implement `lib/date.ts` — generate the 6-row month grid (with leading/trailing days) for any given month.
3. Build `CalendarGrid`, `CalendarHeader`, `DayCell` (default + today + outside-month + selected variants).
4. Stub a side panel mounted via the `?day=` query param. Implement open / close, focus trap, `Esc` handler.
5. Implement `Button`, `Field`, `Tag`, `Item` primitives in `components/ui/`.
6. Inside `DayPanel`, scaffold the four sections: header, note editor (textarea), item list, tag list — wired to local state, not the DB.
7. Hard-code two sample days in dummy data so the cells actually show items, tags, and statuses.
8. Build the public landing page, sign-up / sign-in pages — visual only, no logic.
9. Set up `design-system/components/index.md` — list every component built so far. CLAUDE.md requires this catalog.

**Exit criterion.** Open the deployed app, click around the calendar, see the panel slide in, edit dummy state in memory. Everything looks correct on desktop. Mobile/tablet visibly degrades but doesn't crash.

**Estimated effort.** 8–14 hours.

---

## Phase 3 — Supabase setup

**Goal.** A Supabase project exists, the schema is applied, RLS is enforced, and the Next.js app can talk to it for auth.

**Tasks**

1. Create a new Supabase project (free tier is fine for MVP).
2. Run `supabase/schema.sql` in the SQL Editor.
3. Verify in the Table Editor: `profiles`, `days`, `items`, `tags`, `day_tags` exist with the right columns and RLS enabled.
4. Verify the `handle_new_user` trigger by signing up a test user in Supabase Studio's Auth tab — confirm a `profiles` row appears.
5. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` and to Vercel project env.
6. Install `@supabase/supabase-js` and `@supabase/ssr`.
7. Implement `lib/supabase/client.ts`, `lib/supabase/server.ts`, and `lib/supabase/middleware.ts`.
8. Implement `middleware.ts` to gate `(app)/*` routes. Unauthed users redirect to `/signin`.
9. Wire `signin`, `signup`, `signout`, and the `auth/callback` route handler.
10. Manual test: sign up, sign in, sign out, hit a gated route while logged out — all behave correctly.

**Exit criterion.** A user can create an account, log in, and reach `/calendar` (still showing dummy data — no real data yet). Logging out and trying to reach `/calendar` redirects to `/signin`.

**Estimated effort.** 4–6 hours.

---

## Phase 4 — CRUD for days and items

**Goal.** Replace dummy data with real Supabase data. The user can write notes, add and complete items, navigate months — all persisted, all scoped to them by RLS.

**Tasks**

1. Implement `lib/data/days.ts`: `getMonth(userId, monthStart)` returns days + items for the visible month range. Single query with joins where possible.
2. Implement `lib/data/items.ts`: `createItem`, `updateItem`, `toggleItem`, `deleteItem`.
3. In `calendar/page.tsx` (Server Component), call `getMonth` and pass the data into `CalendarGrid`.
4. In the side panel (Server Component for the day record + Client Components for editing):
   - Note editor: debounce 500ms; on save, call `upsertDay` (insert if missing, update if present).
   - Item add: optimistic insert, server confirms.
   - Item toggle: optimistic update.
   - Item delete: optimistic remove.
5. Implement `router.refresh()` after mutations so the grid re-fetches the affected month.
6. Add an `error.tsx` boundary in `(app)/` to handle fetch failures.
7. Test: create a few days across two months. Refresh. Sign out. Sign in. Confirm everything is still there.

**Exit criterion.** A real user has used the app for at least one full day and the data survives a sign-out / sign-in.

**Estimated effort.** 10–16 hours.

---

## Phase 5 — Tags and visual states

**Goal.** Tags work end-to-end. Day status works. The grid expresses patterns visually.

**Tasks**

1. Implement `lib/data/tags.ts`: `listTags(userId)`, `createTag`, `updateTag`, `deleteTag`, `attachTag(dayId, tagId)`, `detachTag(dayId, tagId)`.
2. Build `TagList`, `TagPicker` inside the side panel. Picker shows existing tags with their colors and a "+ New tag" affordance with the swatch palette.
3. Build `/settings/tags` — list, rename, recolor, delete.
4. Show tags in `DayCell` (max 3 visible + `+N` overflow).
5. Implement `StatusSelector` and persistence on `days.status`.
6. Add the today indicator dot in `DayCell`.
7. Add the `selected` cell variant when `?day=` matches.
8. Make sure the `outside-month` cell variant is fully muted and non-interactive.
9. Implement empty states across the surfaces listed in `docs/ARCHITECTURE.md` § 5.6.
10. Add the `Saved` toast (transient).

**Exit criterion.** A real user can navigate three months of their data and recognize patterns at a glance. Tags persist, statuses persist, the grid looks correct.

**Estimated effort.** 8–12 hours.

---

## Phase 6 — Deploy to Vercel (production-ready)

**Goal.** The app on the Vercel production URL is the version a real user can use without warnings.

**Tasks**

1. Promote env vars in Vercel for **Preview** and **Production**.
2. Update Supabase Auth settings: add the production URL to allowed redirect URLs.
3. Enable Vercel Analytics (optional) and confirm no Personally Identifiable Information leaks.
4. Set up Vercel `vercel.json` only if needed for redirects (probably not).
5. Verify the Lighthouse scores: Performance ≥ 90 (desktop), Accessibility ≥ 95.
6. Verify the auth flow on the production URL end-to-end with a fresh browser profile.
7. Add a small footer to the landing page: brand mark + version (read from `package.json`).

**Exit criterion.** Sharing the production URL with a friend results in them being able to sign up and use the product without help.

**Estimated effort.** 3–5 hours.

---

## Phase 7 — Polish and QA

**Goal.** Round off the rough edges. Every state in `docs/UI_SYSTEM.md` § 8.10 is wired. Edge cases are handled. Documentation is current.

**Tasks**

1. Cover every visual state listed in `docs/ARCHITECTURE.md` § 5.7 — write a manual checklist and walk it.
2. Walk the edge-case categories from the `edge-case-check` skill (data, input, state, permissions, navigation, business logic).
3. Tighten copy: every label, button, empty state, error message. Use the `microcopy` skill if needed.
4. Run the `brand-review` skill on the live UI text.
5. Test responsiveness at 1024 / 1280 / 1440. Confirm tablet (768) is at least usable.
6. Test keyboard navigation across the calendar and the side panel.
7. Test screen reader on a couple of common flows (open day, mark item complete).
8. Confirm `tokens.json` and `tailwind.config.ts` are in sync. Mark them `🔒 LOCKED` in `SPEC.md`.
9. Update `docs/decisions.md` with any non-obvious decisions made along the way.
10. Update `README.md` with the production URL, screenshots, and an updated quick start.
11. Tag a release `v0.1.0` and write release notes.

**Exit criterion.** You'd be willing to put the production URL on your portfolio or share it cold with a stranger.

**Estimated effort.** 6–10 hours.

---

## Cross-phase notes

- **Migrations vs. re-running the schema.** Until Phase 4, re-running `supabase/schema.sql` is fine — there is no real data. From Phase 4 onward, schema changes go through proper migrations (a `supabase/migrations/` folder, ordered by timestamp).
- **Branch hygiene.** Every phase = a feature branch. Merge to `main` only when the exit criterion is met. Vercel preview deploys give you a working URL per branch.
- **Avoid premature abstraction.** No global state library, no UI kit, no testing framework in the first three phases. Add them only when their absence becomes painful.
- **Document decisions inline.** When a non-obvious choice is made, append a one-liner to `docs/decisions.md` immediately. CLAUDE.md treats this as the single rolling log.

---

## Definition of "done" for the MVP

The MVP is done when **all of the following** are true:

- [ ] Phase 1–6 exit criteria are met.
- [ ] The success criteria in `docs/PRODUCT.md` § 2.5 are met.
- [ ] No `❓ NEEDS DECISION` flags remain in any doc — they are either resolved or formally deferred to v2.
- [ ] The production URL is reachable and has been used by at least one real human (you) for a full week without losing data.
