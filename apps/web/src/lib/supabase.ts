import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

function cleanEnv(value: string | undefined) {
  if (!value) return undefined
  // Quita comillas y espacios que a veces se pegan al copiar en Vercel
  return value.trim().replace(/^["']|["']$/g, '').replace(/\/$/, '')
}

const url = cleanEnv(import.meta.env.VITE_SUPABASE_URL as string | undefined)
const anonKey = cleanEnv(import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)

export const isSupabaseConfigured = Boolean(url && anonKey)

/** true si la URL parece un proyecto Supabase (no tu dominio de Vercel) */
export const isSupabaseUrlValid = Boolean(
  url && (url.includes('.supabase.co') || url.includes('.supabase.in')),
)

if (import.meta.env.DEV && url && !isSupabaseUrlValid) {
  console.warn(
    '[Supabase] VITE_SUPABASE_URL no parece un proyecto de Supabase:',
    url,
    '\nDebe ser https://XXXX.supabase.co (Settings → API), no la URL de Vercel.',
  )
}

export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(url!, anonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export function requireSupabase(): SupabaseClient<Database> {
  if (!supabase) {
    throw new Error(
      'Supabase no está configurado. Copiá .env.example a .env y completá las claves.',
    )
  }
  if (!isSupabaseUrlValid) {
    throw new Error(
      'VITE_SUPABASE_URL inválida. Debe ser https://TU-PROYECTO.supabase.co (Settings → API), no tu URL de Vercel.',
    )
  }
  return supabase
}
