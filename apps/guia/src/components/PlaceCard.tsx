import { Clock, MapPin, Navigation, Phone, Star } from 'lucide-react'
import { mediaUrl } from '@/lib/api'
import { directionsUrl, formatDistance } from '@/lib/geo'
import type { GuideConfig, GuideItem } from '@/types'
import { RichText } from './ui'

interface PlaceCardProps {
  item: GuideItem
  origin: Pick<GuideConfig, 'origin_name' | 'origin_lat' | 'origin_lng' | 'origin_maps_query'>
  distanceKm: number | null
  showHours: boolean
}

export function PlaceCard({ item, origin, distanceKm, showHours }: PlaceCardProps) {
  const image = mediaUrl(item.imagen_url)
  const hasCoords = item.lat !== null && item.lng !== null
  const maps =
    hasCoords &&
    directionsUrl(
      { lat: origin.origin_lat, lng: origin.origin_lng, query: origin.origin_maps_query },
      { lat: item.lat as number, lng: item.lng as number },
    )

  return (
    <article className="overflow-hidden rounded-3xl border border-clay/10 bg-paper shadow-sm">
      {image && (
        <img
          src={image}
          alt=""
          className="h-48 w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      )}
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight text-ink">{item.titulo}</h3>
          {item.recomendado && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-peach/50 px-2 py-1 text-xs font-bold text-clay-deep">
              <Star className="h-3.5 w-3.5" />
              Recomendado
            </span>
          )}
        </div>

        {item.descripcion && <RichText text={item.descripcion} />}

        {(showHours || item.horario) && (
          <p className="flex gap-2 text-sm font-semibold text-clay-deep">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{item.horario || 'Horario a confirmar'}</span>
          </p>
        )}

        {item.direccion && (
          <p className="flex gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
            {item.direccion}
          </p>
        )}

        {distanceKm !== null && (
          <p className="text-sm text-olive">
            A {formatDistance(distanceKm)} de {origin.origin_name}
          </p>
        )}

        {item.notas && <p className="text-sm text-muted">{item.notas}</p>}

        <div className="flex flex-wrap gap-2 pt-1">
          {maps && (
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-olive px-4 py-2 text-sm font-semibold text-white"
            >
              <Navigation className="h-4 w-4" />
              Cómo llegar
            </a>
          )}
          {item.link_url && (
            <a
              href={item.link_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-clay/20 px-4 py-2 text-sm font-semibold text-clay"
            >
              Sitio o red
            </a>
          )}
          {item.telefono && (
            <a
              href={`tel:${item.telefono.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-clay/20 px-4 py-2 text-sm font-semibold text-clay"
            >
              <Phone className="h-4 w-4" />
              {item.telefono}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
