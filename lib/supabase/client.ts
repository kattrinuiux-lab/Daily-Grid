// lib/supabase/client.ts
// Creates a single Supabase browser client used across the entire app.
//
// Rules:
// - Import from HERE, never from '@supabase/supabase-js' directly in components.
// - This client is safe for client-side (browser) use only.
// - No auth setup yet — MVP uses anonymous access (RLS is disabled).

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables.\n' +
    'Make sure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
