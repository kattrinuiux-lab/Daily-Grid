// components/ui/Button.tsx
// Reusable button with three visual variants and a loading state.
// Design tokens: see tailwind.config.ts for accent / border / text values.

import { ButtonHTMLAttributes, ReactNode } from 'react'
import Spinner from './Spinner'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?:    Size
  /** Shows a spinner and disables the button while true */
  loading?: boolean
  children: ReactNode
}

// ── Variant styles ────────────────────────────────────────────────────────────
const variantClass: Record<Variant, string> = {
  primary:   'bg-accent text-text-on-accent hover:bg-accent-hover',
  secondary: 'bg-surface text-text-primary border border-border-default hover:bg-hover',
  ghost:     'text-text-primary hover:bg-hover',
}

// ── Size styles ───────────────────────────────────────────────────────────────
// `lg` (h-11 = 44px) meets the iOS/Android minimum touch-target guideline
// and is the recommended size for any primary action on mobile.
const sizeClass: Record<Size, string> = {
  sm: 'h-7  px-3 text-xs  gap-1',
  md: 'h-9  px-3 text-sm  gap-1.5',
  lg: 'h-11 px-4 text-sm  gap-1.5',
}

export default function Button({
  variant  = 'secondary',
  size     = 'md',
  loading  = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      disabled={isDisabled}
      className={[
        // Base
        'inline-flex items-center justify-center rounded-md font-medium',
        'transition-colors duration-150 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        // Variant + size
        variantClass[variant],
        sizeClass[size],
        className,
      ].join(' ')}
      {...props}
    >
      {loading && <Spinner size={12} className="text-current" />}
      {children}
    </button>
  )
}
