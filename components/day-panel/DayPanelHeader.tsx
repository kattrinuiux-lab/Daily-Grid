// components/day-panel/DayPanelHeader.tsx
// The header of the side panel.
//
// Editorial layout — the large date number is the anchor, like a planner page:
//
//   14                          [×]
//   Monday · April 2026
//
// The date number at text-5xl gives the panel an intentional, structured feel —
// it tells you exactly where you are without any ambient noise.

import { parseDate, MONTH_NAMES, DAY_NAMES_LONG } from '@/lib/date'

interface DayPanelHeaderProps {
  dateStr: string    // 'YYYY-MM-DD'
  onClose: () => void
}

export default function DayPanelHeader({ dateStr, onClose }: DayPanelHeaderProps) {
  const date      = parseDate(dateStr)
  const dayName   = DAY_NAMES_LONG[date.getDay()]
  const monthName = MONTH_NAMES[date.getMonth()]

  return (
    <div className="flex items-start justify-between gap-3 w-full max-w-full min-w-0 box-border px-4 md:px-6 pt-5 md:pt-7 pb-4 md:pb-6 flex-shrink-0">

      {/* ── Date block ─────────────────────────────────────────────────────── */}
      <div>
        {/* Large date number — visual anchor of the panel */}
        <p className="text-5xl md:text-6xl font-semibold text-text-primary tabular-nums leading-none tracking-tight">
          {date.getDate()}
        </p>
        {/* Day name · Month Year — day name in accent (selected-state signature), rest muted */}
        <p className="text-xs mt-3 tracking-wide">
          <span className="text-accent">{dayName}</span>
          <span className="mx-1.5 text-text-muted opacity-40">·</span>
          <span className="text-text-secondary">{monthName} {date.getFullYear()}</span>
        </p>
      </div>

      {/* ── Close button ───────────────────────────────────────────────────── */}
      <button
        onClick={onClose}
        aria-label="Close day panel"
        className="w-11 h-11 md:w-8 md:h-8 -mr-2 md:-mr-1 -mt-1 md:mt-0
                   flex items-center justify-center rounded
                   text-text-muted hover:bg-hover hover:text-text-secondary
                   transition-colors duration-150 ease-out flex-shrink-0
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
      >
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M1 1l12 12M13 1L1 13"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

    </div>
  )
}
