export type NovedadRow = {
  id: string
  title: string
  summary: string
  body: string
  image_url: string | null
  published: boolean
  published_at: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type NovedadInsert = {
  title: string
  summary: string
  body?: string
  image_url?: string | null
  published?: boolean
  created_by?: string | null
}

export type NovedadUpdate = Partial<NovedadInsert> & {
  published?: boolean
}

export type Database = {
  public: {
    Tables: {
      novedades: {
        Row: NovedadRow
        Insert: NovedadInsert
        Update: NovedadUpdate
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
