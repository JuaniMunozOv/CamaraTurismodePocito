import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Place } from '@/types/place'
import { placeImages } from '@/types/place'
import { telHref } from '@/lib/format'

type Props = {
  place: Place
}

export function PlaceCard({ place }: Props) {
  const href = place.website && place.website !== '#' ? place.website : place.instagram
  const images = placeImages(place)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (images.length < 2) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, 4000)
    return () => window.clearInterval(id)
  }, [images.length])

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand sm:aspect-[16/10]">
        {images.length > 0 ? (
          <>
            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${place.name}${images.length > 1 ? ` — foto ${i + 1}` : ''}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                  i === index ? 'opacity-100' : 'opacity-0'
                } group-hover:scale-105`}
                style={{ transitionProperty: 'opacity, transform' }}
              />
            ))}
            {images.length > 1 && (
              <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-1.5">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Foto ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-muted">Sin imagen</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{place.name}</h3>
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
