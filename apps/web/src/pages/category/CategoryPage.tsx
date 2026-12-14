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
      <header className="bg-nav px-4 py-10 text-white sm:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
          <img
            src={category.icon}
            alt=""
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
          />
          <div>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl md:text-5xl">
              {category.label}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              {category.description}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:gap-6 sm:py-12 lg:grid-cols-3">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  )
}
