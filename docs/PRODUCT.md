# Daily Grid — Product

This document covers product definition, MVP scope, user stories, and user flows.

---

## 1. Product Definition

### 1.1 Summary

Daily Grid is a monthly calendar where every day is a small workspace. The user sees the entire month at once and adds light content — notes, checklist items, tasks, tags, and statuses — directly into day cells. At the end of the month, the grid becomes a visual record they can read like a heat map: where they showed up, where they didn't, and which activities dominated.

It sits between a calendar (events on dates), a task manager (work to do), and a journal (reflection). Daily Grid is none of those individually. It is a **monthly canvas for the patterns of your life**.

### 1.2 Problem statement

People who track habits, work, workouts, learning, or any personal system run into the same problems:

- **Calendars hide content.** Standard calendars surface scheduled events but make it hard to see what actually happened across a month.
- **Task managers forget context.** Once a task is checked off, it disappears. There is no view of the month as a lived shape.
- **Journals lose structure.** Free-form notes capture detail but cannot be reviewed at a glance.
- **Trackers are too narrow.** Habit apps track one thing per day. Real life is messier — a workout, a meeting note, a tag, and a quick reflection all land on the same day.

The result: people lose sight of how their month actually went. They cannot answer simple questions like *"How many days did I run last month?"* or *"Which weeks did I drop my morning routine?"*

### 1.3 Target users

**Primary persona — the personal systems thinker.** Designers, PMs, founders, students, athletes, writers — people who run their life on lists and want a single canvas where structure (a grid) meets content (whatever is on their mind that day). They review and adjust their systems regularly.

**Secondary persona — the reflective journaler.** Wants to see their month as a shape, not a stack of entries. Less interested in completion mechanics, more in pattern recognition.

**Out of scope.** Teams, scheduling assistants, calendar replacement users, full project managers.

### 1.4 Value proposition

> See your whole month at once. Capture anything inside a day. Look back and read your patterns.

Three concrete promises:

1. **One screen, one month.** No drill-down required to grasp the shape of your month.
2. **Anything fits in a day.** Notes, checklists, tasks, and tags coexist in the same cell.
3. **Patterns become visible.** Tags and completion states turn the grid into a readable record.

### 1.5 Main use cases

1. **Habit and routine tracking.** Tag every day where the user did "workout" or "deep work," then review consistency at month-end.
2. **Light project / freelance log.** Use day cells to record what was worked on, with checklist items and status tags.
3. **Daily journaling with structure.** A note per day, plus a tag for mood or theme, viewed across the month.
4. **Workout and training log.** Tag the type of session, add a checklist of what was done, see weekly cadence.
5. **Study and learning tracker.** Tag subjects studied, note completed sessions, spot gaps.
6. **Personal retrospective.** End-of-month review — what got done, where the gaps were, which tags dominated.

### 1.6 What makes it different

| | Daily Grid | Google Calendar | Todoist / Things | Notion / Obsidian | Habit trackers (Streaks, etc.) |
|---|---|---|---|---|---|
| Sees the whole month at once | yes | partly (hidden in cells) | no | no | no |
| Day cell is a free workspace | yes | no — only events | no — only tasks | no — page-based | no — single metric |
| Mixes notes + tasks + tags + status | yes | no | no | yes, but unstructured | no |
| Pattern review at month end | yes (visual) | no | no | manual | yes (single metric) |
| Designed for analysis, not scheduling | yes | no | no | partly | yes |

The closest cousin is a paper bullet journal monthly spread — but with structure, search, and persistence.

---

## 2. MVP Scope

### 2.1 Must-have features (ship in v1)

1. **Authentication.** Email + password sign-up and sign-in via Supabase Auth.
2. **Monthly calendar view.** Current month rendered as a 7-column grid. Navigation to previous/next month.
3. **Day cell.** Shows date number, up to 3 visible items, an overflow indicator (`+N more`), and tag chips.
4. **Side panel for a single day.** Opens when a cell is clicked. Edit notes, add/edit/check items, attach/detach tags.
5. **Items.** Two types in MVP — **note** (free text) and **checklist item** (text + completed). Drag-to-reorder is *nice-to-have*; in MVP, items are ordered by creation time.
6. **Tags.** User creates named tags with a chosen color. Tags are attached at the day level.
7. **Day status.** A simple status per day — `none` / `partial` / `done` / `off`. Visualized as a subtle cell affordance.
8. **Persistence.** All data saved to Supabase, scoped to the authenticated user via Row Level Security.
9. **Empty states.** Sensible empty UI for "no items today," "no tags yet," and the very first visit.
10. **Responsive.** Works on desktop (primary) and tablet. Mobile is *nice-to-have* in MVP.

### 2.2 Nice-to-have (after MVP works end-to-end)

- Mobile-optimized layout
- Drag to reorder items in the side panel
- Keyboard shortcuts (`J` / `K` to move between days, `N` to add note)
- Quick search across notes and items
- Simple month summary card (count of completed items, top 3 tags)

### 2.3 Later (v2+)

- Tags on individual items (not just days)
- Recurring items / habit templates
- Year view (12 small months)
- Export to Markdown or CSV
- Sharing a read-only month link
- Tag analytics (charts of frequency over months)
- Multiple grids per user (e.g. work grid vs. personal grid)

### 2.4 Explicitly NOT in v1

- Calendar event sync (Google / Outlook)
- Reminders, notifications, push
- Collaboration / multi-user grids
- AI features (auto-tagging, summaries)
- Mobile native apps
- Dark mode (decide post-MVP)
- Theme customization

### 2.5 MVP success criteria

The MVP is successful when:

1. A new user can sign up, see a working monthly grid, and add their first day's content in **under 60 seconds**.
2. The user can complete a full month of daily entries without errors or data loss.
3. At month-end, the user can visually distinguish busy days, off days, and dominant tags **without scrolling or drilling in**.
4. The full flow works on Vercel with Supabase as the backend, deployed and reachable at a public URL.
5. Lighthouse: Performance ≥ 90 on desktop, Accessibility ≥ 95.

---

## 3. User Stories

Stories are grouped by capability. Each follows the form: *As a [role], I want to [action] so that [outcome].*

### Authentication

- As a new user, I want to sign up with email and password so I can start using Daily Grid immediately.
- As a returning user, I want to sign in so I can see my saved data.
- As a user, I want to sign out so my data is not visible on a shared device.

### Calendar navigation

- As a user, I want to see the current month as a grid so I can grasp the whole month at once.
- As a user, I want to move to the previous or next month so I can review past months and plan ahead.
- As a user, I want to jump back to "today" so I can quickly return after browsing.
- As a user, I want today's cell to be visually distinct so I never lose my place.

### Day cell

- As a user, I want to see the first few items of each day at a glance so the grid is informative without being clicked.
- As a user, I want to see an overflow indicator (`+3 more`) when a day has many items so the cell stays clean.
- As a user, I want to see a day's tags as small chips so I can spot patterns across the month.

### Side panel

- As a user, I want to click a day to open it in a side panel so I can edit without leaving the grid.
- As a user, I want to close the panel easily so I can return to the month view.

### Notes

- As a user, I want to add a free-text note to a day so I can capture a thought, observation, or reflection.
- As a user, I want to edit my note so I can refine it later.
- As a user, I want to delete a note so my day stays clean.

### Checklist items / tasks

- As a user, I want to add a checklist item to a day so I can track something I want to do or did.
- As a user, I want to mark an item as completed so I can see what got done.
- As a user, I want to unmark a completed item so I can correct mistakes.
- As a user, I want to delete an item so my day reflects reality.

### Tags

- As a user, I want to create tags with a name and color so I can categorize my days.
- As a user, I want to attach one or more tags to a day so I can later analyze patterns.
- As a user, I want to remove a tag from a day so I can correct mis-tagging.
- As a user, I want to see a list of all my tags so I can reuse them across days.

### Day status

- As a user, I want to set a day's status (`done`, `partial`, `off`, or none) so I can mark how the day went overall.
- As a user, I want the status to be visible in the grid so I can read my month at a glance.

### Month review

- As a user, I want to see all tags I used this month so I know which themes dominated.
- As a user, I want to see how many items I completed this month so I have a simple progress signal.

---

## 4. User Flows

Each flow is a step-by-step happy-path description. Edge cases live in `docs/ARCHITECTURE.md` § *Empty & visual states*.

### 4.1 First visit

1. User lands on `/` (root).
2. They see a marketing-light landing page: product name, one-line description, **Sign up** and **Sign in** buttons.
3. User clicks **Sign up** → `/signup`.
4. User enters email + password → submit.
5. Supabase creates the auth user. App creates a corresponding `profiles` row (via DB trigger).
6. User is redirected to `/calendar` (current month).
7. The calendar shows the current month, all cells empty. A first-time hint appears: *"Click any day to start."*
8. User clicks a cell → side panel opens for that day, ready to receive content.

### 4.2 Monthly calendar view

1. User is on `/calendar?month=YYYY-MM`. Default is current month.
2. The page renders:
   - Header: month name, year, **prev / today / next** navigation, user menu.
   - Grid: 7 columns (Mon–Sun, configurable later), 5–6 rows.
   - Each cell shows: date number (top-left), up to 3 visible items, tag chips (bottom), and a subtle status affordance.
3. Days from the previous/next month that fill out the grid are rendered muted (faded text, no interaction).
4. Today's cell has a subtle accent (a small filled dot next to the date number).
5. User can click prev/next or use keyboard arrows (post-MVP) to navigate.

### 4.3 Opening a day

1. User clicks a day cell.
2. The cell becomes the **selected** state (subtle accent border).
3. A side panel slides in from the right (desktop) or full-screen overlays (tablet/mobile).
4. The panel shows:
   - Header: full date, day-of-week, status selector, close button.
   - Note section (single block of text — empty by default).
   - Items section (list — empty by default with a "+ Add item" affordance).
   - Tags section (chips — empty by default with a "+ Add tag" affordance).
5. If the day already has content, all of it is displayed, fully editable.
6. The grid behind the panel remains visible — clicking another cell switches the panel's day without closing it.
7. Closing the panel: `Esc` key, X button, or clicking outside. The selected state on the cell clears.

### 4.4 Adding a note

1. User opens a day's side panel.
2. They click into the note field (or focus moves there automatically if the day is empty).
3. They type. Auto-save fires after a 500ms debounce (no save button).
4. A subtle saved-indicator appears briefly ("Saved" → fades).
5. Closing the panel without changes is safe — the latest debounced save has already persisted.
6. Note appears as the first row of items in the day cell (truncated to 1 line).

### 4.5 Adding a checklist item

1. User opens a day's side panel.
2. They click "+ Add item" in the items section.
3. A new empty input row appears with focus.
4. They type the item text and press Enter.
5. The item is saved. A new empty input is offered immediately for fast capture.
6. The item appears in the day cell as a row with a checkbox icon.

### 4.6 Marking an item as completed

1. User clicks the checkbox next to a checklist item (in the side panel or directly in the day cell — both work in MVP if simple).
2. The item visually marks as done: checkbox filled, text in muted color (no strikethrough by default).
3. The change persists immediately (optimistic UI, server confirms).
4. If the user clicks the checkbox again, the item un-completes.

### 4.7 Adding tags

1. User opens a day's side panel.
2. They click "+ Add tag" in the tags section.
3. A small picker appears showing existing tags (with their colors) and a "+ New tag" option.
4. User picks an existing tag → it attaches to the day (small chip appears in the side panel and in the cell).
5. Or user clicks "+ New tag," types a name, picks a color from a swatch palette, confirms. The new tag is created and attached in one step.
6. Removing: hover a tag chip → an `x` appears → click to detach (the tag itself is not deleted, only the link to this day).

### 4.8 Reviewing the month

1. User navigates to a past month using the prev arrow or month-picker.
2. They see the grid with all content from that month.
3. Visual signals make patterns immediate:
   - Cells with `status = done` show a filled accent dot.
   - Cells with `status = partial` show a half-filled dot.
   - Cells with `status = off` show a small muted marker.
   - Cells with no content show only the date number, very faded.
   - Tag chips at the bottom of cells reveal which tags clustered on which days.
4. (Post-MVP) A "Month summary" card on the side could show total completed items and top 3 tags.

---

## Open product questions

- `❓ NEEDS DECISION` — Should the week start on Monday or Sunday? Default: Monday (international convention). Add a per-user preference post-MVP.
- `❓ NEEDS DECISION` — Should items in the day cell show a mix (notes + tasks) or only tasks/checklists? Recommendation: show all item types but render notes as plain text rows (no checkbox).
- `🔁 ASSUMPTION` — Empty days are not stored in the DB; a `day` row is created lazily on first edit. Confirm before schema is finalized.
