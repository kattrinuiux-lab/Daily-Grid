// lib/data/items.ts
// All database operations related to the `items` table.

import { supabase } from '@/lib/supabase/client'
import type { Item, ItemType } from '@/lib/types'

// ── Write ─────────────────────────────────────────────────────────────────────

/**
 * Create a new item linked to a day.
 *
 * The day row must already exist before calling this — use getOrCreateDay()
 * from lib/data/days.ts to ensure it does.
 *
 * Returns the full newly-created Item row so we can update local state
 * without a re-fetch.
 */
export async function addItem(
  dayId: string,
  type: ItemType,
  content: string
): Promise<Item> {
  const { data, error } = await supabase
    .from('items')
    .insert({
      day_id: dayId,
      type,
      content: content.trim(),
      is_completed: false,
    })
    .select()
    .single()

  if (error) {
    throw new Error(`[addItem] insert failed: ${error.message}`)
  }

  return data as Item
}

/**
 * Toggle (flip) the is_completed state of a checklist item.
 *
 * We pass the NEW value (not the old one) — the caller computes the flip.
 * This keeps the function simple and predictable.
 */
export async function toggleItem(itemId: string, newCompletedValue: boolean): Promise<void> {
  const { error } = await supabase
    .from('items')
    .update({ is_completed: newCompletedValue })
    .eq('id', itemId)

  if (error) {
    throw new Error(`[toggleItem] update failed: ${error.message}`)
  }
}

/**
 * Permanently delete an item by its ID.
 *
 * The caller is responsible for optimistically removing the item from local
 * state before calling this, and rolling back if this throws.
 */
export async function deleteItem(itemId: string): Promise<void> {
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', itemId)

  if (error) {
    throw new Error(`[deleteItem] delete failed: ${error.message}`)
  }
}
