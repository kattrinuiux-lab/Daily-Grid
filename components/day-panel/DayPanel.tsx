// components/day-panel/DayPanel.tsx
// Day detail surface — adapts to viewport size:
//
//   Mobile  (< md):  Bottom sheet with backdrop, max-height 88vh, slides up
//                    from bottom. Tapping the backdrop closes the panel.
//   Tablet+ (md):    Right side panel — 360px on tablet, 420px on desktop.
//                    Lives inline in the layout flex row, no overlay.
//
// Layout (top to bottom on both viewports):
//   DayPanelHeader — date + close button
//   Scrollable item list (flex-1 overflow-y-auto)
//   AddItemRow — sticky at bottom

'use client'

import { useEffect } from 'react'
import type { DayRecord, ItemType } from '@/lib/types'
import DayPanelHeader from './DayPanelHeader'
import ItemList from './ItemList'
import AddItemRow from './AddItemRow'

interface DayPanelProps {
  dateStr:        string
  dayData?:       DayRecord
  onClose:        () => void
  onAddItem:      (dateStr: string, type: ItemType, content: string) => Promise<void>
  onToggleItem:   (dateStr: string, itemId: string, currentState: boolean) => Promise<void>
  onDeleteItem:   (dateStr: string, itemId: string) => Promise<void>
}

export default function DayPanel({
  dateStr,
  dayData,
  onClose,
  onAddItem,
  onToggleItem,
  onDeleteItem,
}: DayPanelProps) {
  const items = dayData?.items ?? []

  // Close on Escape (covers both viewport modes)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      {/* ── Backdrop (mobile only) ─────────────────────────────────────────── */}
      <div
        className="md:hidden fixed inset-0 z-40 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Panel ──────────────────────────────────────────────────────────────
          Mobile: fixed bottom sheet, full viewport width (inset-x-0 = left:0 right:0).
          Tablet+: inline side panel — 360px / 420px, lives in the layout flex row.
      */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Day details for ${dateStr}`}
        className="fixed left-0 right-0 bottom-0 z-50
                   w-[100dvw] max-w-[100dvw] box-border max-h-[88dvh] rounded-t-lg
                   border-t border-border-subtle overflow-x-hidden overflow-y-hidden
                   md:relative md:left-auto md:right-auto md:bottom-auto
                   md:w-[360px] lg:w-[420px] md:max-w-none md:max-h-none md:rounded-none md:z-auto
                   md:flex-shrink-0 md:h-full
                   md:border-t-0 md:border-l
                   flex flex-col bg-surface"
      >
        {/* Drag handle (mobile visual cue only) */}
        <div className="md:hidden flex justify-center pt-2 pb-1 flex-shrink-0">
          <span className="block w-10 h-1 rounded-full bg-border-default" aria-hidden="true" />
        </div>

        {/* Header */}
        <DayPanelHeader dateStr={dateStr} onClose={onClose} />

        {/* Scrollable item list — uses 100% (relative to sheet), not viewport units */}
        <div className="flex-1 w-full max-w-full min-w-0 box-border
                        overflow-y-auto overflow-x-hidden
                        px-4 md:px-6 py-4 md:py-5">
          <ItemList
            items={items}
            onToggle={(itemId, currentState) => onToggleItem(dateStr, itemId, currentState)}
            onDelete={(itemId) => onDeleteItem(dateStr, itemId)}
          />
        </div>

        {/* Add item — always visible at the bottom. Width is 100% of sheet,
            not viewport, so iOS keyboard-open viewport changes can't drift it. */}
        <div className="w-full max-w-full min-w-0 box-border overflow-hidden
                        px-4 md:px-6 py-4 md:py-5 border-t border-border-subtle flex-shrink-0
                        pb-[max(1rem,env(safe-area-inset-bottom))]">
          <AddItemRow
            onAdd={(type, content) => onAddItem(dateStr, type, content)}
          />
        </div>
      </aside>
    </>
  )
}
