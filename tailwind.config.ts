// tailwind.config.ts
// Tokens are sourced from design-system/tokens.json and mirrored here.
// The values below are the single source of truth for all Tailwind classes used in the app.

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Tailwind default breakpoints kept (sm:640, md:768, lg:1024, xl:1280, 2xl:1536)
  // Mobile-first — base styles target mobile, md: and above target tablet/desktop.
  theme: {
    extend: {
      fontFamily: {
        // Inter is loaded via next/font/google in app/layout.tsx
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        // ── Surface ────────────────────────────────────────────────────────────
        page:    '#0A0A0A',   // whole-page background
        surface: '#111111',   // side panel, dropdowns, dialogs, day cells
        hover:   '#1A1A1A',   // cell / row hover

        // ── Border ─────────────────────────────────────────────────────────────
        border: {
          subtle:  '#1F1F1F',  // grid lines, hairlines
          default: '#2A2A2A',  // inputs, primary borders
          strong:  '#3A3A3A',  // focused inputs, dividers
          accent:  '#C6FF00',  // selected day, focus ring
        },

        // ── Text ───────────────────────────────────────────────────────────────
        text: {
          primary:    '#DCDCDC',  // body text, item content
          secondary:  '#888888',  // labels, day-of-week, metadata
          muted:      '#444444',  // placeholders, hints, ghost text
          'on-accent':'#0A0A0A',  // text on acid-green fill
        },

        // ── Accent ─────────────────────────────────────────────────────────────
        accent: {
          DEFAULT: '#C6FF00',                     // today, primary actions, focus rings
          hover:   '#D4FF33',                     // primary button hover
          soft:    'rgba(198, 255, 0, 0.15)',     // selected row tint, subtle accent fills
        },

        // ── Status dots ────────────────────────────────────────────────────────
        status: {
          done:    '#C6FF00',  // all checklist items completed (matches accent)
          partial: '#666666',  // some done, some not
          off:     '#333333',  // day marked as off (future)
        },

        // ── Tag palette (8 options, each with bg + text) ───────────────────────
        tag: {
          'slate-bg':   '#1A1D21', 'slate-text':   '#9BAABF',
          'blue-bg':    '#101829', 'blue-text':    '#5B8DEF',
          'green-bg':   '#0D1F12', 'green-text':   '#4CAF73',
          'amber-bg':   '#1F1608', 'amber-text':   '#E0A030',
          'rose-bg':    '#1F0C11', 'rose-text':    '#E06080',
          'violet-bg':  '#160F27', 'violet-text':  '#9B72EF',
          'teal-bg':    '#0B1C1A', 'teal-text':    '#3BBFB0',
          'orange-bg':  '#1F1009', 'orange-text':  '#E07840',
        },
      },

      borderRadius: {
        // Sharper edges for dark minimal aesthetic
        none: '0',      // calendar cells — intentionally square
        sm:   '2px',    // tag chips, small badges
        md:   '4px',    // inputs, buttons
        lg:   '6px',    // side panel, dialogs
        full: '9999px',
      },

      // Explicit spacing scale (4 / 8 / 12 / 16 / 24 / 32) layered on Tailwind defaults
      spacing: {
        'sp-1': '4px',
        'sp-2': '8px',
        'sp-3': '12px',
        'sp-4': '16px',
        'sp-6': '24px',
        'sp-8': '32px',
      },

      // Layout tokens
      height: {
        topbar:        '56px',  // desktop top bar
        'topbar-mob':  '52px',  // mobile top bar (slightly tighter)
        touch:         '44px',  // minimum touch target
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
}

export default config
