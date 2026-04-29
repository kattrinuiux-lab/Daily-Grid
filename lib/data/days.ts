// lib/data/days.ts
// All database operations related to the `days` table.

import { supabase } from '@/lib/supabase/client'
import type { DayMap } from '@/lib/types'

// ── Read ─────────────────────────────────────────────────────────────────────

/**
 * Fetch all day rows (with their items) for a given month.
 *
 * Uses PostgREST's embedded resource syntax: `items(...)` follows the
 * foreign key `items.day_id → days.id` automatically.
 *
 * Returns a DayMap (keyed by 'YYYY-MM-DD') for O(1) lookup in the grid.
 */
export async function fetchMonthData(
  year: number,
  month: number // 0-indexed (January = 0)
): Promise<DayMap> {
  const firstDayStr = `${year}-${String(month + 1).padStart(2, '0')}-01`
  const lastDayNum = new Date(year, month + 1, 0).getDate()
  const lastDayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDayNum).padStart(2, '0')}`

  const { data, error } = await supabase
    .from('days')
    .select(`
      id,
      date,
      user_id,
      created_at,
      items (
        id,
        day_id,
        type,
        content,
        is_completed,
        created_at
      )
    `)
    .gte('date', firstDayStr)
    .lte('date', lastDayStr)
    // Items ordered by creation time so they appear in the order they were added
    .order('created_at', { referencedTable: 'items', ascending: true })

  if (error) {
    console.error('[fetchMonthData] Supabase error:', error)
    return {}
  }

  // Build the map
  const map: DayMap = {}
  for (const row of data ?? []) {
    map[row.date] = {
      id: row.id,
      date: row.date,
      user_id: row.user_id ?? null,
      created_at: row.created_at,
      items: (row.items ?? []) as DayMap[string]['items'],
    }
  }

  return map
}

// ── Write ─────────────────────────────────────────────────────────────────────

/**
 * Returns the `id` of an existing day row for this date, or creates a new one.
 *
 * Why not just INSERT? The `days.date` column has a UNIQUE constraint.
 * If we insert blindly we'd get a conflict error on any date that already
 * has content. So we check first.
 */
export async function getOrCreateDay(dateStr: string): Promise<string> {
  // 1. Try to find an existing row
  const { data: existing, error: fetchError } = await supabase
    .from('days')
    .select('id')
    .eq('date', dateStr)
    .maybeSingle()

  if (fetchError) {
    throw new Error(`[getOrCreateDay] fetch failed: ${fetchError.message}`)
  }

  if (existing) return existing.id

  // 2. No existing row — create one
  const { data: created, error: insertError } = await supabase
    .from('days')
    .insert({ date: dateStr })
    .select('id')
    .single()

  if (insertError) {
    throw new Error(`[getOrCreateDay] insert failed: ${insertError.message}`)
  }

  return created.id
}
