// app/page.tsx
// Root route ("/") — immediately redirects to the calendar.
// This keeps the URL clean: the app always opens at /calendar.

import { redirect } from 'next/navigation'

export default function Home() {
  redirect('/calendar')
}
