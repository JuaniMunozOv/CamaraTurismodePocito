import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { ASSETS } from '@/constants/site'
import { CATEGORIES, mapPlacesByCategory } from '@/data/places'
import type { CategorySlug, Place } from '@/types/place'
import { telHref } from '@/lib/format'

const ICON_BY_CATEGORY: Record<CategorySlug, string> = { ...ASSETS.mapIcons }

function makeIcon(url: string) {
  return L.icon({
    iconUrl: url,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -28],
  })
}

function popupHtml(place: Place, iconUrl: string) {
  const links: string[] = []
  if (place.phone) {
    links.push(`Tel: <a href="${telHref(place.phone)}">${place.phone}</a>`)
  }
  if (place.instagram) {
    links.push(`<a href="${place.instagram}" target="_blank" rel="noreferrer">Instagram</a>`)
  }
  if (place.website && place.website !== '#') {
    links.push(`<a href="${place.website}" target="_blank" rel="noreferrer">Sitio web</a>`)
  }
  return `
    <div style="min-width:180px">
      <strong>${place.name}</strong><br/>
      <img src="${iconUrl}" alt="" width="28" height="28" style="margin:6px 0"/><br/>
      ${links.join('<br/>')}
    </div>
  `
}

type Props = {
  highlightId?: string | null
}

export function MapView({ highlightId }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
    }).setView([-31.66, -68.58], 11.2)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    map.scrollWheelZoom.enable()

    const byCat = mapPlacesByCategory()
    const overlays: Record<string, L.LayerGroup> = {}

    for (const cat of CATEGORIES) {
      const icon = makeIcon(ICON_BY_CATEGORY[cat.slug])
      const group = L.layerGroup()
      for (const place of byCat[cat.slug]) {
        if (!place.coords) continue
        L.marker(place.coords, { icon })
          .bindPopup(popupHtml(place, ICON_BY_CATEGORY[cat.slug]))
          .addTo(group)
      }
      group.addTo(map)
      overlays[cat.label] = group
    }

    L.control.layers(undefined, overlays, { collapsed: true }).addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!highlightId || !mapRef.current) return
    const byCat = mapPlacesByCategory()
    for (const cat of CATEGORIES) {
      const place = byCat[cat.slug].find((p) => p.id === highlightId)
      if (place?.coords) {
        mapRef.current.setView(place.coords, 14)
        break
      }
    }
  }, [highlightId])

  return (
    <div
      ref={containerRef}
      className="h-[420px] w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-ink/10 sm:h-[520px]"
      role="application"
      aria-label="Mapa de emprendimientos de Pocito"
    />
  )
}
