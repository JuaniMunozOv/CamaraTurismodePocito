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
  /** Imagen principal (compatibilidad) */
  image?: string
  /** Galería: si hay más de una, la tarjeta muestra carrusel */
  images?: string[]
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
  imageUrl?: string | null
}

/** Une image + images en una lista única sin duplicados */
export function placeImages(place: Place): string[] {
  const list = [...(place.images ?? [])]
  if (place.image && !list.includes(place.image)) {
    list.unshift(place.image)
  }
  return list
}
