// components/day-panel/Item.tsx
// A single item row in the side panel — handles both 'note' and 'checklist' types.
//
// note      → read-only text with an em-dash indicator
// checklist → checkbox that toggles is_completed on click
//
// Delete button:
//   - Hidden at rest (opacity-0), revealed on group hover (opacity-100)
//   - Shown on the far right of every row
//   - Calm ghost style — not red/destructive; just a quiet ×
//   - For checklist rows: stopPropagation prevents the toggle from firing

'use client'

import type { Item as ItemType } from '@/lib/types'

interface ItemProps {
  item:     ItemType
  onToggle: () => void
  onDelete: () => void
}

// Shared delete button — same for notes and checklists
function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()  // prevent checklist toggle from firing
        onDelete()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation()
          e.preventDefault()
          onDelete()
        }
      }}
      aria-label="Delete item"
      tabIndex={0}
      className="
        flex-shrink-0 w-9 h-9 md:w-7 md:h-7 -mr-1.5 md:-mr-1 flex items-center justify-center rounded
        text-text-muted
        opacity-60 md:opacity-0 md:group-hover:opacity-100
        hover:text-text-secondary hover:bg-border-subtle
        transition-opacity duration-100
        focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent
      "
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  )
}

export default function Item({ item, onToggle, onDelete }: ItemProps) {

  // ── Note ─────────────────────────────────────────────────────────────────────
  if (item.type === 'note') {
    return (
      <div className="flex items-start gap-2.5 py-3 md:py-2.5 px-3 rounded min-h-[44px] md:min-h-0 group
                      hover:bg-white/[0.025] transition-colors duration-150 ease-out">
        {/* Em-dash indicator */}
        <span className="text-text-muted text-sm leading-snug flex-shrink-0 mt-0.5 select-none">
          —
        </span>
        {/* Content fills available space */}
        <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap break-words flex-1 min-w-0">
          {item.content}
        </p>
        <DeleteButton onDelete={onDelete} />
      </div>
    )
  }

  // ── Checklist ────────────────────────────────────────────────────────────────
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
      aria-pressed={item.is_completed}
      aria-label={`${item.is_completed ? 'Completed' : 'Incomplete'}: ${item.content}`}
      className="flex items-start gap-2.5 py-3 md:py-2.5 px-3 rounded min-h-[44px] md:min-h-0 cursor-pointer group
                 hover:bg-white/[0.025] transition-colors duration-150 ease-out
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
    >
      {/* Custom checkbox */}
      <div
        aria-hidden="true"
        className={[
          'w-4 h-4 rounded-sm border flex-shrink-0 mt-0.5',
          'flex items-center justify-center transition-colors duration-150 ease-out',
          item.is_completed
            ? 'bg-accent border-accent'
            : 'border-border-default group-hover:border-border-strong',
        ].join(' ')}
      >
        {item.is_completed && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path
              d="M2 5l2 2.5L8 3"
              stroke="#0A0A0A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Text */}
      <span
        className={[
          'text-sm leading-relaxed break-words flex-1 min-w-0',
          item.is_completed ? 'line-through text-text-muted' : 'text-text-primary',
        ].join(' ')}
      >
        {item.content}
      </span>

      <DeleteButton onDelete={onDelete} />
    </div>
  )
}
