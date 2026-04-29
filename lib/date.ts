// lib/date.ts
// Date utility functions for the calendar grid.
// Uses vanilla JS Date — no external date library needed for MVP.
// All functions use LOCAL time (not UTC) so day numbers match what the user sees.

// ── Constants ─────────────────────────────────────────────────────────────────

// Short weekday names — Monday-first (calendar grid week order, NOT JS getDay() order).
// Use these only for display; index calendar columns directly with this array.
export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

// Full weekday names — keep Sunday-first to match JS Date.getDay() (0 = Sunday).
// This is used to look up the long name from a Date object: DAY_NAMES_LONG[date.getDay()]
export const DAY_NAMES_LONG = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
] as const

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const

// ── Core helpers ──────────────────────────────────────────────────────────────

/**
 * Format a Date to 'YYYY-MM-DD' using LOCAL time.
 * This is the canonical key format used throughout the app.
 */
export function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Parse a 'YYYY-MM-DD' string into a Date in LOCAL time.
 * Avoids the UTC-offset issue that `new Date('YYYY-MM-DD')` causes.
 */
export function parseDate(str: string): Date {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/**
 * Returns true if the given Date is today (local time comparison).
 */
export function isToday(date: Date): boolean {
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

// ── Calendar grid ────────────────────────────────────────────────────────────

/**
 * Build the array of cells for a monthly calendar grid.
 *
 * Returns (Date | null)[] where:
 * - null = empty padding cell before the first day of the month
 * - Date = an actual day in the month
 *
 * The array length is always a multiple of 7 (complete rows).
 * Grid starts on Monday — converts JS Date.getDay() (0=Sun..6=Sat) to a
 * Monday-first index (0=Mon..6=Sun) via (getDay() + 6) % 7.
 */
export function getCalendarCells(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1)
  const lastDayNum = new Date(year, month + 1, 0).getDate()
  // Convert Sun-first (0..6) to Mon-first (0=Mon..6=Sun)
  const startDow = (firstDay.getDay() + 6) % 7

  const cells: (Date | null)[] = []

  // Null padding before the 1st of the month
  for (let i = 0; i < startDow; i++) {
    cells.push(null)
  }

  // One Date per day in the month
  for (let d = 1; d <= lastDayNum; d++) {
    cells.push(new Date(year, month, d))
  }

  // Pad to a complete last row
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return cells
}

/**
 * Get the first and last date strings of a given month.
 * Used to build the Supabase query range.
 */
export function getMonthRange(year: number, month: number): { start: string; end: string } {
  const start = formatDate(new Date(year, month, 1))
  const end = formatDate(new Date(year, month + 1, 0))
  return { start, end }
}

/**
 * Human-readable label for the side panel header.
 * Example: "Monday, April 14, 2026"
 */
export function formatDayLabel(dateStr: string): string {
  const date = parseDate(dateStr)
  return `${DAY_NAMES_LONG[date.getDay()]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
}
