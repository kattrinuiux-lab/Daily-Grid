// components/calendar/CalendarGrid.tsx
// The main calendar grid — 7 columns × N rows.
//
// Responsibilities:
//   1. Generate the array of cells (Date | null) for the month
//   2. Render null cells as empty filler divs (before/after the month)
//   3. Render DayCell for actual days, passing selection + data props

import { getCalendarCells, formatDate } from '@/lib/date'
import type { DayMap } from '@/lib/types'
import CalendarHeader from './CalendarHeader'
import DayCell from './DayCell'

interface CalendarGridProps {
  year:        number
  month:       number         // 0-indexed
  dayMap:      DayMap
  selectedDay: string | null  // 'YYYY-MM-DD' or null
  onSelectDay: (dateStr: string) => void
}

export default function CalendarGrid({
  year,
  month,
  dayMap,
  selectedDay,
  onSelectDay,
}: CalendarGridProps) {
  const cells = getCalendarCells(year, month)

  return (
    // Outer container fills whatever space is left after the side panel.
    // border-l + border-t: the grid's left and top border.
    // The cells themselves carry border-r + border-b, forming the full grid.
    <div className="flex flex-col flex-1 min-w-0 w-full max-w-full border-l border-t border-border-subtle">
      <CalendarHeader />

      {/*
        grid-cols-7 + auto-rows: each row is the same height.
        We use a CSS custom property trick to make rows equal-height
        without a fixed height — they expand to fill the available space.
      */}
      <div
        className="grid grid-cols-7 flex-1"
        style={{ gridAutoRows: '1fr' }}
      >
        {cells.map((date, index) => {
          if (!date) {
            // Empty padding cell — before or after the month's days
            return (
              <div
                key={`pad-${index}`}
                className="border-r border-b border-border-subtle bg-page"
                aria-hidden="true"
              />
            )
          }

          const dateStr = formatDate(date)

          return (
            <DayCell
              key={dateStr}
              date={date}
              dayData={dayMap[dateStr]}
              isSelected={dateStr === selectedDay}
              onClick={() => onSelectDay(dateStr)}
            />
          )
        })}
      </div>
    </div>
  )
}
