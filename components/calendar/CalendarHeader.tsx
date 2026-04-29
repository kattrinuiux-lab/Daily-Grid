// components/calendar/CalendarHeader.tsx
// The row of weekday labels above the calendar grid (Mon Tue Wed … Sun).
// Static — no props needed. Week starts on Monday (see lib/date.ts).

import { DAY_NAMES } from '@/lib/date'

export default function CalendarHeader() {
  return (
    <div className="grid grid-cols-7 border-b border-border-subtle">
      {DAY_NAMES.map((day) => (
        <div
          key={day}
          className="py-2 md:py-3 text-center text-[10px] md:text-[11px] font-medium text-text-muted
                     tracking-widest uppercase select-none"
        >
          {day}
        </div>
      ))}
    </div>
  )
}
