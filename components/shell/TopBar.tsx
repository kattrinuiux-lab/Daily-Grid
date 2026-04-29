// components/shell/TopBar.tsx
// The top navigation bar — 56px, white, bottom hairline.
//
// Layout:
//   Left   — brand mark (grid icon + "Daily Grid" wordmark)
//   Right  — month navigation (‹ Month Year ›) + Today button + MVP badge
//
// The brand is anchored to the left edge.
// The month controls sit on the right side so the calendar grid has
// maximum horizontal real estate on the left.

'use client'

import { MONTH_NAMES } from '@/lib/date'

interface TopBarProps {
  year:          number
  month:         number   // 0-indexed
  onPrevMonth:   () => void
  onNextMonth:   () => void
  onToday:       () => void
}

export default function TopBar({
  year,
  month,
  onPrevMonth,
  onNextMonth,
  onToday,
}: TopBarProps) {
  return (
    <header className="h-topbar-mob md:h-topbar border-b border-border-subtle flex items-center justify-between px-4 md:px-8 flex-shrink-0 bg-surface">

      {/* ── Brand ──────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 select-none">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="text-text-primary">
          <rect x="1"  y="1"  width="8" height="8" rx="1.5" fill="currentColor" />
          <rect x="11" y="1"  width="8" height="8" rx="1.5" fill="currentColor" fillOpacity="0.35" />
          <rect x="1"  y="11" width="8" height="8" rx="1.5" fill="currentColor" fillOpacity="0.35" />
          <rect x="11" y="11" width="8" height="8" rx="1.5" fill="currentColor" fillOpacity="0.15" />
        </svg>
        <span className="text-sm font-semibold text-text-primary tracking-tight">Daily Grid</span>
      </div>

      {/* ── Controls (right side) ───────────────────────────────────────────── */}
      <div className="flex items-center gap-2 md:gap-5">

        {/* Month navigation */}
        <div className="flex items-center gap-0.5 md:gap-1">
          <button
            onClick={onPrevMonth}
            aria-label="Previous month"
            className="w-9 h-9 md:w-7 md:h-7 flex items-center justify-center rounded text-text-muted
                       hover:bg-hover hover:text-text-secondary transition-colors duration-150 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="text-sm font-medium text-text-primary w-[112px] md:w-[148px] text-center tabular-nums select-none">
            {MONTH_NAMES[month]} {year}
          </span>

          <button
            onClick={onNextMonth}
            aria-label="Next month"
            className="w-9 h-9 md:w-7 md:h-7 flex items-center justify-center rounded text-text-muted
                       hover:bg-hover hover:text-text-secondary transition-colors duration-150 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Divider — hidden on mobile */}
        <span className="hidden md:block w-px h-4 bg-border-subtle flex-shrink-0" aria-hidden="true" />

        {/* Today */}
        <button
          onClick={onToday}
          className="h-9 md:h-7 px-3 text-xs font-medium text-text-secondary
                     border border-border-default rounded
                     hover:bg-hover hover:text-text-primary
                     transition-colors duration-150 ease-out
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
        >
          Today
        </button>

        {/* MVP badge — desktop only */}
        <span className="hidden md:inline text-[10px] font-medium text-text-muted/60 tracking-wider uppercase select-none">
          MVP
        </span>
      </div>

    </header>
  )
}
