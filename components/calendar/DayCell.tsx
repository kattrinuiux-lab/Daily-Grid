// components/calendar/DayCell.tsx
// A single day square in the monthly calendar grid.
//
// Visual states:
//   empty        — only date number (no items)
//   has-content  — shows count indicators at the bottom of the cell
//   today        — date number on filled accent circle
//   selected     — 1px accent inset ring, hover background
//
// Status dot (top-right of date row):
//   accent  → all checklist items completed
//   partial → some completed, some not
//   (none)  → no checklist items
//
// Count indicators (bottom of cell):
//   ● N    → N notes
//   ☑ D/T  → D done out of T checklist items

import type { DayRecord } from '@/lib/types'
import { isToday } from '@/lib/date'

interface DayCellProps {
  date:        Date
  dayData?:    DayRecord
  isSelected:  boolean
  onClick:     () => void
}

export default function DayCell({ date, dayData, isSelected, onClick }: DayCellProps) {
  const items   = dayData?.items ?? []
  const today   = isToday(date)

  // Status dot
  const checklistItems = items.filter((i) => i.type === 'checklist')
  const allDone  = checklistItems.length > 0 && checklistItems.every((i) => i.is_completed)
  const someDone = checklistItems.some((i) => i.is_completed)

  // Count indicators
  const noteCount      = items.filter((i) => i.type === 'note').length
  const checklistTotal = checklistItems.length
  const checklistDone  = checklistItems.filter((i) => i.is_completed).length

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() }
      }}
      aria-label={[
        date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        items.length > 0 ? `${items.length} item${items.length !== 1 ? 's' : ''}` : 'empty',
        'Open day',
      ].join(' — ')}
      aria-selected={isSelected}
      className={[
        'border-r border-b border-border-subtle',
        'min-w-0 overflow-hidden',
        'min-h-[88px] md:min-h-[120px] p-1.5 md:p-3 flex flex-col',
        'cursor-pointer select-none outline-none',
        'transition-all duration-150 ease-out',
        isSelected
          // Selected: brighter surface + inset accent ring + soft outer glow.
          // relative + z-10 so the glow extends above neighboring cells.
          ? 'bg-[#1C1C1C] ring-1 ring-inset ring-border-accent relative z-10 ' +
            'shadow-[0_0_24px_rgba(198,255,0,0.18)]'
          : 'bg-surface hover:bg-hover focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-accent',
      ].join(' ')}
    >
      {/* ── Date row ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        {/* Date number */}
        <span
          className={[
            'text-[13px] font-medium w-6 h-6 flex items-center justify-center',
            'rounded-full tabular-nums flex-shrink-0 leading-none',
            'transition-colors duration-150 ease-out',
            today
              ? 'bg-accent text-text-on-accent'
              : isSelected
                ? 'text-accent font-semibold'
                : 'text-text-secondary',
          ].join(' ')}
        >
          {date.getDate()}
        </span>

        {/* Status dot — only when checklist items exist */}
        {checklistItems.length > 0 && (
          <span
            aria-hidden="true"
            className={[
              'w-1.5 h-1.5 rounded-full flex-shrink-0',
              allDone  ? 'bg-status-done'    :
              someDone ? 'bg-status-partial'  :
                         'bg-border-default',
            ].join(' ')}
          />
        )}
      </div>

      {/* ── Count indicators ─────────────────────────────────────────────── */}
      {/* Mobile: stack vertically so narrow cells (~42px @ 320px viewport) don't overflow.
          Desktop: inline horizontal row. */}
      {(noteCount > 0 || checklistTotal > 0) && (
        <div className="flex flex-col md:flex-row md:items-center gap-0.5 md:gap-2.5 mt-auto pt-1 md:pt-2 min-w-0">
          {noteCount > 0 && (
            <span className="text-[10px] text-text-muted tabular-nums leading-none truncate">
              ● {noteCount}
            </span>
          )}
          {checklistTotal > 0 && (
            <span className="text-[10px] text-text-muted tabular-nums leading-none truncate">
              ☑ {checklistDone}/{checklistTotal}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
