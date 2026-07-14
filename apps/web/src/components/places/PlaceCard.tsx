import { Link } from 'react-router-dom'
import type { Place } from '@/types/place'
import { telHref } from '@/lib/format'

type Props = {
  place: Place
}

export function PlaceCard({ place }: Props) {
  const href = place.website && place.website !== '#' ? place.website : place.instagram

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:shadow-md">
      <div className="aspect-[16/10] overflow-hidden bg-sand">
        {place.image ? (
          <img
            src={place.image}
            alt={place.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">Sin imagen</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl font-semibold text-ink">{place.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">{place.description}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {place.phone && (
            <a href={telHref(place.phone)} className="font-semibold text-nav hover:underline">
              Llamar
            </a>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent hover:underline"
            >
              Visitanos
            </a>
          )}
          {place.coords && (
            <Link
              to={`/?lugar=${place.id}#mapa`}
              className="font-semibold text-olive hover:underline"
            >
              Ver en mapa
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
