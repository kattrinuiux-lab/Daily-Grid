// components/ui/Spinner.tsx
// A simple animated loading spinner.
// Used for full-page loads (calendar data fetching) and inline button states.

interface SpinnerProps {
  /** Size in pixels. Defaults to 16. */
  size?: number
  /** Additional Tailwind classes for color etc. */
  className?: string
}

export default function Spinner({ size = 16, className = 'text-text-muted' }: SpinnerProps) {
  return (
    <svg
      className={`animate-spin ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Loading"
      role="status"
    >
      {/* Track */}
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        className="opacity-20"
      />
      {/* Active arc */}
      <path
        d="M4 12a8 8 0 018-8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="opacity-75"
      />
    </svg>
  )
}
