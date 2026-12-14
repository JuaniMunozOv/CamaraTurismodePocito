export const SECTION_SLUGS = [
  'actividades',
  'historicos',
  'comer',
  'faq',
  'alojarte',
  'vino',
  'olivo',
] as const

export type SectionSlug = (typeof SECTION_SLUGS)[number]

export const HOURS_SECTIONS = new Set<SectionSlug>(['comer', 'alojarte'])

export interface Section {
  slug: SectionSlug
  title: string
  description: string
  icon: string
  sort_order: number
  published: boolean
}

export interface GuideItem {
  id: string
  section_slug: SectionSlug
  titulo: string
  descripcion: string
  imagen_url: string | null
  link_url: string | null
  lat: number | null
  lng: number | null
  direccion: string | null
  telefono: string | null
  notas: string | null
  horario: string | null
  recomendado: boolean
  sort_order: number
  published: boolean
}

export interface FaqItem {
  id: string
  pregunta: string
  respuesta: string
  sort_order: number
  published: boolean
}

export interface GuideConfig {
  brand_name: string
  welcome_kicker: string
  welcome_title: string
  welcome_text: string
  hub_kicker: string
  hub_title: string
  hub_text: string
  origin_name: string
  origin_address: string
  origin_lat: number
  origin_lng: number
  origin_maps_query: string
  site_url: string
  instagram_url: string
  private: boolean
}

export interface AdminConfig extends GuideConfig {
  access_token: string
}

export interface GuidePayload {
  config: GuideConfig
  sections: Section[]
  items: GuideItem[]
  faq: FaqItem[]
  private: boolean
}

export interface AdminPayload {
  config: AdminConfig
  sections: Section[]
  items: GuideItem[]
  faq: FaqItem[]
}

export interface ItemDraft {
  section_slug: SectionSlug
  titulo: string
  descripcion: string
  imagen_url: string
  link_url: string
  lat: string
  lng: string
  direccion: string
  telefono: string
  notas: string
  horario: string
  recomendado: boolean
  published: boolean
}
