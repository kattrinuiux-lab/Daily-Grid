# Daily Grid — UI System

This document defines the visual system for Daily Grid: direction, layout, color, type, spacing, components, tag colors, and state visuals.

---

## 8. UI System

### 8.1 Visual direction

> **Calm minimal with a structured system feel.** Clean, light, grid-focused. The calendar is the main element. No heavy cards, no decorative chrome. Subtle borders, generous whitespace, neutral palette. Color appears only in tags and light state signals. Side panel is a Notion-like editing surface — quiet, structured, focused on clarity.

The product feels like a **system**, not a journal app. The user should sense that everything has its place and that the app is doing the least amount possible to stay out of the way of the content.

Three guiding rules:

1. **The grid does the work.** Structure communicates structure. Borders are 1px and lightweight. Cells breathe. The eye reads the month, not the chrome.
2. **Color is meaning.** White / neutral surfaces. Black / dark text. Color appears only when it carries information — tag chips, today indicator, status dots.
3. **No false weight.** No drop shadows on cards. No gradients. No decorative icons. Every visual element has a job.

Reference vibes (for direction, not copying): Linear settings panels, early Notion, paper graph notebooks, Things 3 (without iOS softness).

### 8.2 Layout principles

- **8-px base.** All spacing, sizing, and alignment derives from a 4px grid (with 8px the most-used step).
- **Calendar takes the canvas.** Min 1024px desktop, the grid fills width minus 32px padding.
- **No card containers around the grid.** The grid sits on the page background.
- **Side panel is a peer surface, not a popover.** Persistent right rail when open, 420px wide, white background, full height.
- **Top bar is thin.** 56px tall. Bottom 1px hairline border.

```
desktop layout (≥1024px)
┌───────────────────────────────────────────────────────────────┐
│  56px TopBar                                                  │
├───────────────────────────────────────────────────────────────┤
│  32px outer padding                                           │
│  ┌─────────────────────────────────────┐  ┌────────────────┐  │
│  │                                     │  │                │  │
│  │           CalendarGrid              │  │   DayPanel     │  │
│  │           7 cols × 5–6 rows         │  │   420px wide   │  │
│  │           cells: 1fr × min 120px    │  │                │  │
│  │                                     │  │                │  │
│  └─────────────────────────────────────┘  └────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### 8.3 Color tokens

Stored in `design-system/tokens.json` and exposed to Tailwind via `tailwind.config.ts`. All values below are MVP defaults — locked in `SPEC.md` once approved.

#### Surface

| Token | Value | Use |
|---|---|---|
| `bg-page` | `#FAFAFA` | Whole-page background |
| `bg-surface` | `#FFFFFF` | Side panel, dropdowns, dialogs |
| `bg-hover` | `#F4F4F5` | Cell / row hover |
| `bg-selected` | `#EFF2FF` | Selected day cell (very faint accent) |

#### Border

| Token | Value | Use |
|---|---|---|
| `border-subtle` | `#EAEAEA` | Grid lines, default borders |
| `border-default` | `#E0E0E0` | Inputs, primary borders |
| `border-strong` | `#C9C9C9` | Focused inputs, dividers needing weight |
| `border-accent` | `#3057FF` | Selected day, today, focus ring |

#### Text

| Token | Value | Use |
|---|---|---|
| `text-primary` | `#0A0A0A` | Body text, item content |
| `text-secondary` | `#525252` | Labels, day-of-week, metadata |
| `text-muted` | `#A1A1A1` | Outside-month dates, placeholders, hints |
| `text-on-accent` | `#FFFFFF` | Text on the accent fill |

#### Accent

| Token | Value | Use |
|---|---|---|
| `accent` | `#3057FF` | Today indicator, primary buttons, focus rings |
| `accent-hover` | `#2447D9` | Primary button hover |
| `accent-soft` | `#EFF2FF` | Accent backgrounds (selected cell) |

#### Status

The day status uses very small dots — these are the only indicator colors used outside of tags.

| Token | Value | Use |
|---|---|---|
| `status-done` | `#1F9D55` | Filled dot for `status = done` |
| `status-partial` | `#D97706` | Filled dot for `status = partial` |
| `status-off` | `#A1A1A1` | Outline dot for `status = off` |

### 8.4 Tag color palette

Tags are the only consistently colorful element. Eight options, all balanced for legibility on white. Each tag color exposes a `bg` and a `text` value to keep contrast safe.

| Name | bg | text | Sample |
|---|---|---|---|
| `slate` | `#EEF1F5` | `#3B4452` | quiet default |
| `blue` | `#E6EEFE` | `#1E40AF` | work, focus |
| `green` | `#E6F6EC` | `#166534` | health, exercise |
| `amber` | `#FCF1DA` | `#854D0E` | learning, study |
| `rose` | `#FBE7EC` | `#9F1239` | personal, journaling |
| `violet` | `#EFE9FE` | `#5B21B6` | creative, side projects |
| `teal` | `#D9F2EF` | `#115E59` | meetings, calls |
| `orange` | `#FCEBDA` | `#9A3412` | admin, errands |

All tag combos pass 4.5:1 contrast for the chip text on the chip background.

### 8.5 Typography

- **Family:** `Inter` (variable). Fallback stack: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- **Numbers:** tabular figures (`font-feature-settings: "tnum"`) on the calendar so date numbers align in cells.

**Scale (rem, 16px base)**

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `text-xs` | 0.6875rem (11px) | 16px | 500 | Tag chips, micro-labels |
| `text-sm` | 0.8125rem (13px) | 18px | 400 | Items in cells, secondary text |
| `text-base` | 0.875rem (14px) | 20px | 400 | Body, side panel content |
| `text-md` | 1rem (16px) | 24px | 500 | Section headings in the side panel |
| `text-lg` | 1.25rem (20px) | 28px | 600 | Day-of-week + date in panel header |
| `text-xl` | 1.5rem (24px) | 32px | 600 | Month name in top bar |
| `text-2xl` | 2rem (32px) | 40px | 700 | Landing hero only |

**Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold — landing only).

### 8.6 Spacing

4px base. Tailwind defaults map directly: `1` = 4px, `2` = 8px, `3` = 12px, `4` = 16px, `6` = 24px, `8` = 32px, `12` = 48px.

**Common rhythms**

| Surface | Spacing |
|---|---|
| Page padding (desktop) | 32px outer |
| Top bar inner padding | 16px vertical, 24px horizontal |
| Cell inner padding | 8px |
| Cell gap (between cells) | 0 (cells are bordered, not gapped — for grid feel) |
| Side panel padding | 24px |
| Section spacing inside panel | 24px between sections |
| Item row vertical padding | 8px |
| Tag chip padding | 4px vertical, 8px horizontal |

### 8.7 Radii

Small — the system feels sharp and structured.

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 4px | Tag chips, item rows, small buttons |
| `radius-md` | 6px | Inputs, dropdown menus, primary buttons |
| `radius-lg` | 8px | Side panel, dialogs |
| `radius-none` | 0 | Calendar cells (intentional — square grid) |

### 8.8 Borders & dividers

- **All borders are 1px.** No 2px borders anywhere in MVP except the day cell focus ring.
- **Calendar grid lines:** `border-subtle` (#EAEAEA), 1px. The grid is the dominant visual structure.
- **Focus ring:** 2px solid `border-accent`, offset 2px, on every focusable element.

### 8.9 Components — visual specs

#### Day cell

- Container: 1px `border-subtle`, no radius, white background.
- Min height: 120px (desktop). Width: `1fr` of the grid.
- Padding: 8px.
- Layout: vertical stack — date row · spacer · items · tags row.
- Date number: `text-sm`, 500 weight, `text-secondary`. Right of the date: status dot if any.
- Items: `text-sm`, `text-primary`. Up to 3 visible. Each: `▢` or `✓` icon + text (truncated). Completed items use `text-muted`.
- Overflow: `text-xs`, `text-muted`, format `+N more`.
- Tags row (bottom): up to 3 chips visible, gap 4px. If more, `+N` text-only suffix.

**Variants**

| State | Visual delta |
|---|---|
| `default` | as above |
| `hover` | background → `bg-hover` |
| `today` | small filled accent dot to the right of the date number |
| `selected` | 2px `border-accent` instead of 1px subtle |
| `outside-month` | text → `text-muted`, no hover, no click |
| `empty` | only date number, slightly smaller item area |

#### Top bar

- Height: 56px. White background. Bottom 1px `border-subtle`.
- Left: brand mark (icon + "Daily Grid" wordmark).
- Center: month nav — `‹ April 2026 ›`. Today button to the right.
- Right: account menu (avatar circle with first letter of display name).

#### Buttons

| Variant | Background | Text | Border |
|---|---|---|---|
| `primary` | `accent` | `text-on-accent` | none |
| `secondary` | `bg-surface` | `text-primary` | 1px `border-default` |
| `ghost` | transparent | `text-primary` | none |
| `destructive` | `#FBE7EC` | `#9F1239` | none — used rarely |

- Heights: 32px (default), 28px (small), 40px (large).
- Padding: 12px horizontal (default).
- Disabled state: 50% opacity.
- Loading state: spinner replaces leading icon (or appears at left of text).

#### Inputs

- 36px height. 1px `border-default`. Radius `md`. Padding 12px.
- Focus: 2px `border-accent` ring, no shift.
- Error: 1px `#9F1239` border + helper text below.

#### Side panel

- 420px wide, white, full viewport height minus top bar.
- Left edge: 1px `border-subtle`.
- Padding: 24px.
- No shadow on desktop. On tablet/mobile when overlaying, a 0.5 opacity black scrim sits behind it.

#### Tag chip

- Height: 22px. Radius `sm`. Padding: 4px / 8px.
- `text-xs`, weight 500, color = chip's `text` token. Background = chip's `bg` token.
- When inside the side panel and removable: a small `×` appears on hover, 12px, same text color, 4px gap.

#### Item

- Row height: 32px. Padding: 8px / 0.
- Checkbox: 16px square, 1.5px border `border-default`. Checked: filled `accent`, white check icon.
- Text: `text-sm`. Completed items shift to `text-muted` and the checkbox fills.
- Hover (in side panel): background `bg-hover`. A drag handle dot column shows on the right (post-MVP), reserve 12px for it.

#### Status selector (segmented)

- 4 segments — `None / Partial / Done / Off`.
- Height: 28px. Each segment 64px wide.
- Default: 1px `border-default`, white, `text-secondary`.
- Selected: `bg-selected`, `border-accent` 1px, `text-primary`.

#### Toast

- Bottom-right, 16px from edges. White, 1px `border-default`, radius `md`, padding 12px / 16px.
- 4-second auto-dismiss.

### 8.10 State visuals (cross-cutting)

| State | Default approach |
|---|---|
| **Loading** | `Spinner` 16px in the place of an icon, or a 1px shimmer bar at the top of the panel for full-panel loads. |
| **Empty** | `EmptyState` block — single line of `text-muted` + an optional CTA button. No illustrations. |
| **Error** | Inline message in red token (`#9F1239`) + retry button. No alert dialogs except for destructive confirms. |
| **Saved** | Tiny `Saved` text fade in/out, top of the side panel, 1.5s duration. No emoji, no checkmark — keep it quiet. |
| **Disabled** | 50% opacity, `cursor: not-allowed`. |
| **Focus** | 2px `border-accent` ring, offset 2px. Always visible — this is non-negotiable for keyboard users. |

### 8.11 Iconography

- **Source:** Lucide icons.
- **Default size:** 16px in compact UI (cells, items, buttons), 20px in the side panel header, 24px in the top bar.
- **Stroke:** 1.5px (Lucide default), color = current text color.
- **No filled icons** in MVP except the today dot and the checked checkbox.

### 8.12 Motion

- **Transitions:** 150ms ease-out for hovers, 200ms ease-out for the side panel slide.
- **Reduced motion:** Respect `prefers-reduced-motion` — the panel snaps in instead of sliding.
- **No animations on data change** in MVP (no flashing rows on save).

### 8.13 Accessibility hard rules

- Body text contrast ≥ 4.5:1. Large text and UI elements ≥ 3:1.
- Hit target ≥ 32px on desktop pointer, ≥ 44px on touch.
- Focus visible everywhere.
- Side panel traps focus while open. `Esc` closes it. Closing returns focus to the originating cell.
- Day cells have an aria-label like *"April 14, 2026 — 3 items, 2 tags, status done. Open day."*

### 8.14 Tokens file (sketch)

To be created at `design-system/tokens.json` in Phase 1 of the roadmap. Schema:

```json
{
  "color": {
    "bg": { "page": "#FAFAFA", "surface": "#FFFFFF", "hover": "#F4F4F5", "selected": "#EFF2FF" },
    "border": { "subtle": "#EAEAEA", "default": "#E0E0E0", "strong": "#C9C9C9", "accent": "#3057FF" },
    "text": { "primary": "#0A0A0A", "secondary": "#525252", "muted": "#A1A1A1", "onAccent": "#FFFFFF" },
    "accent": { "DEFAULT": "#3057FF", "hover": "#2447D9", "soft": "#EFF2FF" },
    "status": { "done": "#1F9D55", "partial": "#D97706", "off": "#A1A1A1" },
    "tag": {
      "slate":  { "bg": "#EEF1F5", "text": "#3B4452" },
      "blue":   { "bg": "#E6EEFE", "text": "#1E40AF" },
      "green":  { "bg": "#E6F6EC", "text": "#166534" },
      "amber":  { "bg": "#FCF1DA", "text": "#854D0E" },
      "rose":   { "bg": "#FBE7EC", "text": "#9F1239" },
      "violet": { "bg": "#EFE9FE", "text": "#5B21B6" },
      "teal":   { "bg": "#D9F2EF", "text": "#115E59" },
      "orange": { "bg": "#FCEBDA", "text": "#9A3412" }
    }
  },
  "radius": { "none": "0", "sm": "4px", "md": "6px", "lg": "8px" },
  "space":  { "1": "4px", "2": "8px", "3": "12px", "4": "16px", "6": "24px", "8": "32px", "12": "48px" },
  "type":   { "family": { "sans": "Inter, system-ui, sans-serif" } }
}
```

Once tokens.json is locked, the values are mirrored in `tailwind.config.ts` so Tailwind classes stay aligned with the source. They become `🔒 LOCKED` per CLAUDE.md.

---

## Open UI questions

- `❓ NEEDS DECISION` — Dark mode for v1.1 or v2? Recommendation: defer to v1.1 once the light system is locked. The token structure already supports themed values.
- `❓ NEEDS DECISION` — Show item type icons (`▢` for checklist, ✦ for note) in the cell, or use them only in the side panel? Recommendation: show in both — a glanceable cell needs the differentiation.
- `🔁 ASSUMPTION` — `Inter` is acceptable as the brand face. If we want a more characterful display face for the landing, we can layer one in without disturbing the app face.
