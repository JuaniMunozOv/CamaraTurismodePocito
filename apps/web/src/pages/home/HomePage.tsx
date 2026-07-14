import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HeroSlideshow, PartnersMarquee } from '@/components/home'
import { CategoryGrid } from '@/components/places'
import { MapView } from '@/components/map'
import { NewsSection } from '@/components/news'
import { ASSETS } from '@/constants/site'

export function HomePage() {
  const [params] = useSearchParams()
  const highlightId = useMemo(() => params.get('lugar'), [params])

  return (
    <>
      <HeroSlideshow />

      <PartnersMarquee />

      <div id="rubros">
        <CategoryGrid />
      </div>

      <NewsSection />

      <section id="mapa" className="mx-auto max-w-6xl px-4 py-16" aria-labelledby="mapa-title">
        <div className="mb-8 max-w-2xl">
          <h2 id="mapa-title" className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Mapa de emprendedores
          </h2>
          <p className="mt-3 text-muted">
            Activá o desactivá capas por rubro y encontrá cada lugar en Pocito.
          </p>
        </div>
        <MapView highlightId={highlightId} />
      </section>

      <section className="relative overflow-hidden">
        <img
          src={ASSETS.vines}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-nav/80" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center text-white">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Experiencias auténticas en San Juan
          </h2>
          <p className="mt-4 text-white/85">
            Prestadores familiares unidos para mostrar los paisajes y sabores únicos de Pocito.
          </p>
        </div>
      </section>
    </>
  )
}
