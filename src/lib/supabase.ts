import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string) || 'https://placeholder.supabase.co'
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || 'placeholder-anon-key'

if (
  import.meta.env.VITE_SUPABASE_URL === undefined ||
  import.meta.env.VITE_SUPABASE_ANON_KEY === undefined
) {
  console.warn(
    '[Supabase] VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set. ' +
    'Add these to your Vercel environment variables. Database features will not work until configured.'
  )
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
