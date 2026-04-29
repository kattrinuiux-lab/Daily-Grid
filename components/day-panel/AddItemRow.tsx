// components/day-panel/AddItemRow.tsx
// The add-item affordance at the bottom of the side panel.
//
// Collapsed state:
//   A full-width "+ Add New Item" button with acid-green accent border.
//   Clicking opens the input form, defaulting to Note type.
//
// Active state:
//   Type switcher tabs (Note | Checklist) — click to toggle type.
//   Matching input (textarea for notes, single-line for checklist).
//   Inline Add / Cancel actions.
//
// Keyboard shortcuts:
//   Enter         → submit (all types)
//   Shift+Enter   → newline (note textarea only)
//   Escape        → cancel

'use client'

import { useState, KeyboardEvent } from 'react'

interface AddItemRowProps {
  onAdd: (type: 'note' | 'checklist', content: string) => Promise<void>
}

export default function AddItemRow({ onAdd }: AddItemRowProps) {
  const [activeType, setActiveType] = useState<'note' | 'checklist' | null>(null)
  const [value,      setValue]      = useState('')
  const [loading,    setLoading]    = useState(false)

  const handleSubmit = async () => {
    if (!value.trim() || !activeType) return
    setLoading(true)
    try {
      await onAdd(activeType, value.trim())
      setValue('')
      setActiveType(null)
    } catch (err) {
      console.error('[AddItemRow] failed to add item:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setActiveType(null)
    setValue('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Escape') { handleCancel(); return }
    if (e.key === 'Enter' && !(activeType === 'note' && e.shiftKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // ── Active form ───────────────────────────────────────────────────────────────

  if (activeType) {
    return (
      <div className="flex flex-col gap-3 w-full max-w-full min-w-0 box-border overflow-hidden">

        {/* Type switcher */}
        <div className="flex gap-4">
          <button
            onClick={() => { setActiveType('note'); setValue('') }}
            className={[
              'text-xs pb-1 border-b-2 transition-colors duration-150 ease-out',
              activeType === 'note'
                ? 'text-accent border-accent'
                : 'text-text-muted border-transparent hover:text-text-secondary',
            ].join(' ')}
          >
            Note
          </button>
          <button
            onClick={() => { setActiveType('checklist'); setValue('') }}
            className={[
              'text-xs pb-1 border-b-2 transition-colors duration-150 ease-out',
              activeType === 'checklist'
                ? 'text-accent border-accent'
                : 'text-text-muted border-transparent hover:text-text-secondary',
            ].join(' ')}
          >
            Checklist
          </button>
        </div>

        {/* Input */}
        {activeType === 'note' ? (
          <textarea
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a note…"
            rows={3}
            className="w-full max-w-full min-w-0 box-border block text-base md:text-sm text-text-primary placeholder:text-text-muted
                       border border-border-default rounded-md px-3 py-2.5
                       resize-none leading-relaxed bg-surface
                       focus:outline-none focus:border-border-accent focus:ring-1 focus:ring-accent/20
                       transition-colors duration-150 ease-out"
          />
        ) : (
          <input
            autoFocus
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Item text…"
            className="w-full max-w-full min-w-0 box-border block text-base md:text-sm text-text-primary placeholder:text-text-muted
                       border border-border-default rounded-md px-3 py-2.5
                       bg-surface
                       focus:outline-none focus:border-border-accent focus:ring-1 focus:ring-accent/20
                       transition-colors duration-150 ease-out"
          />
        )}

        {/* Actions
            Mobile (<md): stacked vertically, each button is w-full so nothing can
              be cut off by a narrow viewport. Add appears on top (primary action,
              stays visible above keyboard); Cancel below.
            Desktop (≥md): horizontal row, right-aligned, intrinsic widths. */}
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-end
                        gap-2 md:gap-3 w-full max-w-full min-w-0 box-border">
          <button
            onClick={handleCancel}
            className="w-full md:w-auto text-xs text-text-muted hover:text-text-secondary
                       min-h-touch md:min-h-0 md:px-2
                       border border-border-default md:border-0 rounded-md md:rounded
                       transition-colors duration-150 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !value.trim()}
            className="w-full md:w-auto text-xs font-medium bg-accent text-text-on-accent
                       md:px-3 h-touch md:h-8 rounded-md
                       hover:bg-accent-hover disabled:opacity-30
                       transition-colors duration-150 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
          >
            {loading ? 'Adding…' : 'Add'}
          </button>
        </div>
      </div>
    )
  }

  // ── Collapsed: full-width accent-bordered button ──────────────────────────────

  return (
    <button
      onClick={() => setActiveType('note')}
      className="w-full max-w-full min-w-0 box-border text-xs font-medium text-accent
                 border border-accent rounded-md
                 min-h-touch md:min-h-0 md:py-2 px-3 text-center md:text-left
                 hover:bg-accent-soft transition-colors duration-150 ease-out
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent"
    >
      + Add New Item
    </button>
  )
}
