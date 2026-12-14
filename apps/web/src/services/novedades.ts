import { requireSupabase, supabase } from '@/lib/supabase'
import type { NovedadInsert, NovedadRow, NovedadUpdate } from '@/types/database'

const BUCKET = 'novedades'

export async function fetchPublishedNovedades(): Promise<NovedadRow[]> {
  if (!supabase) return []

  const { data, error } = await supabase
    .from('novedades')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function fetchAllNovedades(): Promise<NovedadRow[]> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('novedades')
    .select('*')
    .order('updated_at', { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function fetchNovedadById(id: string): Promise<NovedadRow | null> {
  const client = requireSupabase()
  const { data, error } = await client.from('novedades').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data
}

export async function createNovedad(input: NovedadInsert): Promise<NovedadRow> {
  const client = requireSupabase()
  const {
    data: { user },
  } = await client.auth.getUser()

  const { data, error } = await client
    .from('novedades')
    .insert({ ...input, created_by: user?.id ?? null })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateNovedad(id: string, input: NovedadUpdate): Promise<NovedadRow> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('novedades')
    .update(input)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteNovedad(id: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('novedades').delete().eq('id', id)
  if (error) throw error
}

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/pjpeg',
]
const MAX_BYTES = 3 * 1024 * 1024 // 3 MB

function normalizeExt(file: File): string {
  const fromName = file.name.split('.').pop()?.toLowerCase()
  if (fromName && ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(fromName)) {
    return fromName === 'jpeg' ? 'jpg' : fromName
  }
  if (file.type.includes('png')) return 'png'
  if (file.type.includes('webp')) return 'webp'
  if (file.type.includes('gif')) return 'gif'
  return 'jpg'
}

export async function uploadNovedadImage(file: File): Promise<string> {
  const type = (file.type || '').toLowerCase()
  const okType = !type || ALLOWED_TYPES.includes(type)
  const okName = /\.(jpe?g|png|webp|gif)$/i.test(file.name)
  if (!okType && !okName) {
    throw new Error('Formato no permitido. Usá JPG, PNG, WebP o GIF.')
  }
  if (file.size > MAX_BYTES) {
    throw new Error('La imagen supera 3 MB. Comprimila e intentá de nuevo.')
  }

  const client = requireSupabase()
  const ext = normalizeExt(file)
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`

  const { error } = await client.storage.from(BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: type || `image/${ext === 'jpg' ? 'jpeg' : ext}`,
  })
  if (error) {
    throw new Error(
      error.message.includes('row-level security') || error.message.includes('policy')
        ? 'No se pudo subir: revisá que el bucket “novedades” exista y sea público (SQL schema).'
        : error.message,
    )
  }

  const { data } = client.storage.from(BUCKET).getPublicUrl(path)
  if (!data.publicUrl) {
    throw new Error('No se obtuvo la URL pública de la imagen.')
  }
  return data.publicUrl
}
