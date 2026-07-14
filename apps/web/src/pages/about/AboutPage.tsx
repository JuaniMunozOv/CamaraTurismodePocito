export function AboutPage() {
  return (
    <div className="pt-16">
      <section className="relative min-h-[50vh] overflow-hidden">
        <iframe
          className="absolute inset-0 h-full w-full scale-110 border-0"
          src="https://player.vimeo.com/video/989131187?badge=0&autopause=0&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0"
          allow="autoplay; fullscreen; picture-in-picture"
          title="Cámara de Turismo Pocito"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative z-10 flex min-h-[50vh] items-end px-4 pb-12 pt-28">
          <h1 className="mx-auto w-full max-w-6xl font-display text-4xl font-bold text-white sm:text-5xl">
            ¿Quiénes somos?
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-lg leading-relaxed text-muted">
          Somos una asociación de prestadores turísticos, en su mayoría empresas familiares que, con
          pasión y tradición, ofrecemos experiencias auténticas que reflejan la esencia de nuestra
          tierra, generando cambios y aporte social.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Descubrí con nosotros los paisajes y sabores únicos que solo Pocito puede brindar.
        </p>
      </section>
    </div>
  )
}
