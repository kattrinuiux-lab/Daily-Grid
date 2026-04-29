// app/calendar/page.tsx
// The main calendar page — the heart of Daily Grid.
//
// This is a Client Component because it manages interactive state:
//   - Current month (year + month)
//   - Selected day (which day's panel is open)
//   - DayMap (all fetched data for the visible month)
//
// Data flow:
//   1. On mount and on month change → fetchMonthData → setDayMap
//   2. User clicks a day → setSelectedDay → DayPanel mounts
//   3. User adds item → getOrCreateDay + addItem → optimistic state update
//   4. User toggles checklist → optimistic update → DB write → rollback on error

'use client'

import { useState, useEffect, useCallback } from 'react'
import TopBar        from '@/components/shell/TopBar'
import CalendarGrid  from '@/components/calendar/CalendarGrid'
import DayPanel      from '@/components/day-panel/DayPanel'
import Spinner       from '@/components/ui/Spinner'
import { fetchMonthData, getOrCreateDay } from '@/lib/data/days'
import { addItem as addItemToDb, toggleItem as toggleItemInDb, deleteItem as deleteItemFromDb } from '@/lib/data/items'
import { formatDate } from '@/lib/date'
import type { DayMap, ItemType } from '@/lib/types'

export default function CalendarPage() {
  const today = new Date()

  // ── Month state ─────────────────────────────────────────────────────────────
  const [year,  setYear]  = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())   // 0-indexed

  // ── Panel state ──────────────────────────────────────────────────────────────
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  // ── Data state ───────────────────────────────────────────────────────────────
  const [dayMap,  setDayMap]  = useState<DayMap>({})
  const [loading, setLoading] = useState(true)

  // ── Fetch ─────────────────────────────────────────────────────────────────────
  const loadMonth = useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchMonthData(year, month)
      setDayMap(data)
    } catch (err) {
      console.error('[CalendarPage] failed to load month data:', err)
    } finally {
      setLoading(false)
    }
  }, [year, month])

  useEffect(() => {
    loadMonth()
  }, [loadMonth])

  // ── Month navigation ──────────────────────────────────────────────────────────
  const handlePrevMonth = () => {
    if (month === 0) { setYear((y) => y - 1); setMonth(11) }
    else               setMonth((m) => m - 1)
    setSelectedDay(null)
  }

  const handleNextMonth = () => {
    if (month === 11) { setYear((y) => y + 1); setMonth(0) }
    else                setMonth((m) => m + 1)
    setSelectedDay(null)
  }

  const handleToday = () => {
    setYear(today.getFullYear())
    setMonth(today.getMonth())
    setSelectedDay(formatDate(today))
  }

  // ── Day selection ─────────────────────────────────────────────────────────────
  // Clicking the same day again closes the panel
  const handleSelectDay = (dateStr: string) => {
    setSelectedDay((prev) => (prev === dateStr ? null : dateStr))
  }

  // ── Add item ──────────────────────────────────────────────────────────────────
  // 1. Ensure a `days` row exists for this date
  // 2. Insert the item
  // 3. Optimistically update local state (no re-fetch needed)
  const handleAddItem = useCallback(async (
    dateStr: string,
    type:    ItemType,
    content: string
  ) => {
    const dayId  = await getOrCreateDay(dateStr)
    const newItem = await addItemToDb(dayId, type, content)

    setDayMap((prev) => {
      const existing = prev[dateStr]

      if (existing) {
        // Day already in map — append item
        return {
          ...prev,
          [dateStr]: { ...existing, items: [...existing.items, newItem] },
        }
      }

      // Day was just created — add it to the map
      return {
        ...prev,
        [dateStr]: {
          id:         dayId,
          date:       dateStr,
          user_id:    null,
          created_at: new Date().toISOString(),
          items:      [newItem],
        },
      }
    })
  }, [])

  // ── Toggle checklist item ─────────────────────────────────────────────────────
  // Optimistic: flip immediately, then write to DB.
  // On failure: roll back to the original value.
  const handleToggleItem = useCallback(async (
    dateStr:      string,
    itemId:       string,
    currentState: boolean
  ) => {
    const newState = !currentState

    // Optimistic update
    setDayMap((prev) => {
      const day = prev[dateStr]
      if (!day) return prev
      return {
        ...prev,
        [dateStr]: {
          ...day,
          items: day.items.map((item) =>
            item.id === itemId ? { ...item, is_completed: newState } : item
          ),
        },
      }
    })

    // Persist
    try {
      await toggleItemInDb(itemId, newState)
    } catch (err) {
      console.error('[CalendarPage] toggle failed, rolling back:', err)
      // Rollback: revert to original state
      setDayMap((prev) => {
        const day = prev[dateStr]
        if (!day) return prev
        return {
          ...prev,
          [dateStr]: {
            ...day,
            items: day.items.map((item) =>
              item.id === itemId ? { ...item, is_completed: currentState } : item
            ),
          },
        }
      })
    }
  }, [])

  // ── Delete item ───────────────────────────────────────────────────────────────
  // Optimistic: remove immediately, then delete from DB.
  // On failure: restore the item back to its original position.
  const handleDeleteItem = useCallback(async (
    dateStr: string,
    itemId:  string
  ) => {
    // Capture the item before removal so we can restore it on failure
    let removedItem: DayMap[string]['items'][number] | undefined
    let removedIndex = -1

    setDayMap((prev) => {
      const day = prev[dateStr]
      if (!day) return prev
      removedIndex = day.items.findIndex((i) => i.id === itemId)
      removedItem  = day.items[removedIndex]
      return {
        ...prev,
        [dateStr]: {
          ...day,
          items: day.items.filter((i) => i.id !== itemId),
        },
      }
    })

    try {
      await deleteItemFromDb(itemId)
    } catch (err) {
      console.error('[CalendarPage] delete failed, restoring item:', err)
      // Restore the item at its original position
      if (removedItem !== undefined) {
        setDayMap((prev) => {
          const day = prev[dateStr]
          if (!day) return prev
          const restoredItems = [...day.items]
          restoredItems.splice(removedIndex, 0, removedItem!)
          return {
            ...prev,
            [dateStr]: { ...day, items: restoredItems },
          }
        })
      }
    }
  }, [])

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-screen w-full max-w-full bg-page-depth overflow-x-hidden overflow-y-hidden">

      <TopBar
        year={year}
        month={month}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
      />

      <main className="flex flex-1 min-w-0 overflow-hidden px-3 py-3 md:px-8 md:py-6">
        {loading ? (
          // Full-page loading state
          <div className="flex-1 flex items-center justify-center">
            <Spinner size={20} />
          </div>
        ) : (
          <>
            {/* Calendar grid — fills available width */}
            <CalendarGrid
              year={year}
              month={month}
              dayMap={dayMap}
              selectedDay={selectedDay}
              onSelectDay={handleSelectDay}
            />

            {/* Side panel — mounts only when a day is selected */}
            {selectedDay && (
              <DayPanel
                dateStr={selectedDay}
                dayData={dayMap[selectedDay]}
                onClose={() => setSelectedDay(null)}
                onAddItem={handleAddItem}
                onToggleItem={handleToggleItem}
                onDeleteItem={handleDeleteItem}
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}
