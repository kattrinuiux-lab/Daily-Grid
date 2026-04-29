// components/day-panel/ItemList.tsx
// Renders all items for the selected day inside the side panel.
//
// Groups items by type — NOTES section first, CHECKLIST section second.
// Section labels are shown only when that type has at least one item.
// Shows an inline empty state when there are no items yet.

import type { Item as ItemType } from '@/lib/types'
import Item from './Item'

interface ItemListProps {
  items:    ItemType[]
  onToggle: (itemId: string, currentState: boolean) => void
  onDelete: (itemId: string) => void
}

export default function ItemList({ items, onToggle, onDelete }: ItemListProps) {
  if (items.length === 0) {
    return (
      <p className="text-xs text-text-muted px-3 py-1 tracking-wide">
        No items yet.
      </p>
    )
  }

  const notes      = items.filter((i) => i.type === 'note')
  const checklists = items.filter((i) => i.type === 'checklist')

  return (
    <div className="flex flex-col gap-5">

      {/* ── Notes section ─────────────────────────────────────────────────── */}
      {notes.length > 0 && (
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-medium text-text-secondary tracking-[0.18em] uppercase px-3 mb-1.5 select-none">
            Notes
          </span>
          {notes.map((item) => (
            <Item
              key={item.id}
              item={item}
              onToggle={() => onToggle(item.id, item.is_completed)}
              onDelete={() => onDelete(item.id)}
            />
          ))}
        </div>
      )}

      {/* ── Checklist section ─────────────────────────────────────────────── */}
      {checklists.length > 0 && (
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-medium text-text-secondary tracking-[0.18em] uppercase px-3 mb-1.5 select-none">
            Checklist
          </span>
          {checklists.map((item) => (
            <Item
              key={item.id}
              item={item}
              onToggle={() => onToggle(item.id, item.is_completed)}
              onDelete={() => onDelete(item.id)}
            />
          ))}
        </div>
      )}

    </div>
  )
}
