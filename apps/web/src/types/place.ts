export type CategorySlug =
  | 'bodegas'
  | 'aceiteras'
  | 'gastronomia'
  | 'alojamientos'
  | 'actividades'

export type Place = {
  id: string
  name: string
  category: CategorySlug
  description: string
  image?: string
  website?: string
  phone?: string
  instagram?: string
  coords?: [number, number]
  onMap?: boolean
}

export type Category = {
  slug: CategorySlug
  label: string
  short: string
  icon: string
  description: string
}

export type Novelty = {
  id: string
  title: string
  date: string
  summary: string
  body: string
}
