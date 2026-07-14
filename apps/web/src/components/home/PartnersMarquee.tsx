import { PARTNER_LOGOS } from '@/data/partners'

export function PartnersMarquee() {
  // Duplicamos la lista para que el loop CSS no se corte
  const loop = [...PARTNER_LOGOS, ...PARTNER_LOGOS]

  return (
    <section
      className="overflow-hidden border-y border-ink/10 bg-white py-8"
      aria-label="Empresas asociadas a la Cámara"
    >
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.25em] text-nav">
        Integrantes de la Cámara
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24" />

        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused] sm:gap-14">
          {loop.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="flex h-16 w-28 shrink-0 items-center justify-center sm:h-20 sm:w-32"
            >
              <img
                src={src}
                alt={`Logo asociado ${(i % PARTNER_LOGOS.length) + 1}`}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
