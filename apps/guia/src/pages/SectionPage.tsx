import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { usePageMeta } from '@/lib/meta'
import { GuideLayout } from '@/components/GuideLayout'
import { useGuide } from '@/components/guide-context'
import { PlaceCard } from '@/components/PlaceCard'
import { RichText } from '@/components/ui'
import { haversineKm } from '@/lib/geo'
import { HOURS_SECTIONS, type SectionSlug } from '@/types'

const RADII = [5, 10, 20, 40]

export function SectionPage() {
  const { slug = '' } = useParams()
  const guide = useGuide()
  const section = guide.sections.find((entry) => entry.slug === slug)
  const [radius, setRadius] = useState<number | null>(null)
  const showHours = HOURS_SECTIONS.has(slug as SectionSlug)
  const byDistance = showHours

  const entries = useMemo(() => {
    if (!section || section.slug === 'faq') return []
    const origin = { lat: guide.config.origin_lat, lng: guide.config.origin_lng }
    return guide.items
      .filter((item) => item.section_slug === section.slug)
      .map((item) => ({
        item,
        distanceKm:
          item.lat !== null && item.lng !== null ? haversineKm(origin, { lat: item.lat, lng: item.lng }) : null,
      }))
      .filter((entry) => radius === null || (entry.distanceKm !== null && entry.distanceKm <= radius))
      .sort((a, b) => {
        if (!byDistance) return a.item.sort_order - b.item.sort_order
        if (a.distanceKm === null && b.distanceKm === null) return a.item.sort_order - b.item.sort_order
        if (a.distanceKm === null) return 1
        if (b.distanceKm === null) return -1
        return a.distanceKm - b.distanceKm
      })
  }, [byDistance, guide.config.origin_lat, guide.config.origin_lng, guide.items, radius, section])

  usePageMeta(section ? `${section.title} — Guía de Pocito` : 'Guía de Pocito')

  if (!section) {
    return (
      <GuideLayout brand={guide.config.brand_name} backTo="/guia">
        <p>Esa sección no está publicada.</p>
      </GuideLayout>
    )
  }

  return (
    <GuideLayout brand={guide.config.brand_name} backTo="/guia" backLabel="Guía">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive">Pocito</p>
        <h1 className="mt-1 font-display text-4xl text-ink">{section.title}</h1>
        {section.description && <RichText text={section.description} className="mt-4" />}

        {section.slug === 'faq' ? (
          <div className="mt-6 space-y-3">
            {guide.faq.map((faq) => (
              <details key={faq.id} className="rounded-2xl border border-clay/10 bg-paper p-4">
                <summary className="cursor-pointer font-semibold text-ink">{faq.pregunta}</summary>
                <RichText text={faq.respuesta} className="mt-3" />
              </details>
            ))}
            {guide.faq.length === 0 && <p className="text-muted">Todavía no hay preguntas publicadas.</p>}
          </div>
        ) : (
          <>
            {showHours && (
              <div className="mt-5 flex flex-wrap gap-2">
                <FilterChip active={radius === null} onClick={() => setRadius(null)} label="Todos" />
                {RADII.map((km) => (
                  <FilterChip
                    key={km}
                    active={radius === km}
                    onClick={() => setRadius(km)}
                    label={`${km} km`}
                  />
                ))}
              </div>
            )}
            <div className="mt-5 space-y-4">
              {entries.map(({ item, distanceKm }) => (
                <PlaceCard
                  key={item.id}
                  item={item}
                  origin={guide.config}
                  distanceKm={distanceKm}
                  showHours={showHours}
                />
              ))}
              {entries.length === 0 && (
                <p className="rounded-2xl bg-paper p-5 text-muted">
                  No hay fichas en este radio. Probá con “Todos” o sumá lugares desde el panel.
                </p>
              )}
            </div>
          </>
        )}
    </GuideLayout>
  )
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
        active ? 'bg-olive text-white' : 'bg-paper text-muted'
      }`}
    >
      {label}
    </button>
  )
}
