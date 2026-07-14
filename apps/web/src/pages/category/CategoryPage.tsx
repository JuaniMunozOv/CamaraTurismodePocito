import { Navigate, useParams } from 'react-router-dom'
import { PlaceCard } from '@/components/places'
import { getCategory, placesByCategory } from '@/data/places'
import type { CategorySlug } from '@/types/place'

const SLUGS: CategorySlug[] = [
  'bodegas',
  'aceiteras',
  'gastronomia',
  'alojamientos',
  'actividades',
]

export function CategoryPage() {
  const { slug } = useParams()
  if (!slug || !SLUGS.includes(slug as CategorySlug)) {
    return <Navigate to="/" replace />
  }

  const category = getCategory(slug)!
  const places = placesByCategory(slug as CategorySlug)

  return (
    <div className="pt-16">
      <header className="bg-nav px-4 py-14 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-5">
          <img src={category.icon} alt="" className="h-16 w-16 object-contain" />
          <div>
            <h1 className="font-display text-4xl font-semibold sm:text-5xl">{category.label}</h1>
            <p className="mt-2 max-w-xl text-white/85">{category.description}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  )
}
