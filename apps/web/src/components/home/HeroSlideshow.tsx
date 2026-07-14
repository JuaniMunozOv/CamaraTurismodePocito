import { useEffect, useState } from 'react'
import { ASSETS, SITE } from '@/constants/site'

const SLIDES = [
  { src: ASSETS.hero, alt: 'Descubrí Pocito' },
  { src: ASSETS.gallery, alt: 'Paisaje de Pocito' },
  { src: ASSETS.vines, alt: 'Viñas de Pocito' },
] as const

const INTERVAL_MS = 4500

export function HeroSlideshow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden">
      {SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fetchPriority={i === 0 ? 'high' : 'low'}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/25" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-4 pb-16 pt-28 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl">
          <img
            src={ASSETS.logo}
            alt={SITE.name}
            className="mb-6 h-20 w-20 object-contain drop-shadow-lg sm:h-24 sm:w-24 animate-[fadeUp_0.8s_ease-out]"
          />
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.1] text-white drop-shadow sm:text-6xl animate-[fadeUp_0.9s_ease-out]">
            {SITE.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90 sm:text-xl animate-[fadeUp_1s_ease-out]">
            {SITE.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-[fadeUp_1.1s_ease-out]">
            <a
              href="#mapa"
              className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink shadow-lg transition hover:bg-accent-soft"
            >
              Descubrí Pocito
            </a>
            <a
              href="#rubros"
              className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Ver rubros
            </a>
          </div>

          <div className="mt-10 flex gap-2" aria-hidden>
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Ir a imagen ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-8 bg-accent' : 'w-3 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
