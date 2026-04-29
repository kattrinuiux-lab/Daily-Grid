// lib/types.ts
// Shared TypeScript types that mirror the Supabase database schema.
// Keep these in sync with the actual column names in your Supabase tables.

// ── Item ──────────────────────────────────────────────────────────────────────
// Maps to the `items` table.
// type = 'note'      → a free-text note, no completion state
// type = 'checklist' → a task that can be checked off

export type ItemType = 'note' | 'checklist'

export interface Item {
  id: string
  day_id: string
  type: ItemType
  content: string
  is_completed: boolean
  created_at: string
}

// ── DayRecord ────────────────────────────────────────────────────────────────
// Maps to the `days` table, with its related items embedded.
// user_id is nullable for MVP (no auth yet).

export interface DayRecord {
  id: string
  date: string       // 'YYYY-MM-DD'
  user_id: string | null
  created_at: string
  items: Item[]
}

// ── DayMap ───────────────────────────────────────────────────────────────────
// The main data structure used throughout the app.
// Keyed by date string ('YYYY-MM-DD') for O(1) lookups from any day cell.

export type DayMap = Record<string, DayRecord>
