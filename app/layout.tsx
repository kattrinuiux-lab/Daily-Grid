// app/layout.tsx
// Root layout — wraps every page.
//
// Responsibilities:
//   - Load Inter via next/font (zero layout shift, automatic subsetting)
//   - Set page metadata (title, description)
//   - Apply antialiasing and the CSS custom property for the font

import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Load Inter with the latin subset.
// next/font injects it as a CSS variable so Tailwind can reference it.
const inter = Inter({
  subsets:  ['latin'],
  variable: '--font-inter',
  display:  'swap',
})

export const metadata: Metadata = {
  title:       'Daily Grid',
  description: 'A flexible monthly calendar where every day is a small workspace.',
}

export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  // Match the page background so iOS adapts the address-bar/notch chrome
  themeColor:   '#0A0A0A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased h-full`}>
        {children}
      </body>
    </html>
  )
}
