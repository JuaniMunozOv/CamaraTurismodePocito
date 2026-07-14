import { ASSETS, SITE } from '@/constants/site'

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row">
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${SITE.email}`}
            className="rounded-full bg-white/10 p-2.5 transition hover:bg-white/20"
            aria-label="Enviar correo"
          >
            <img src={ASSETS.emailIcon} alt="" className="h-6 w-6" />
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white/10 p-2.5 transition hover:bg-white/20"
            aria-label="Instagram"
          >
            <img src={ASSETS.instagramIcon} alt="" className="h-6 w-6" />
          </a>
        </div>
        <div className="text-center sm:text-left">
          <p className="font-display text-lg">{SITE.name}</p>
          <p className="mt-1 text-sm text-white/70">{SITE.domain}</p>
        </div>
        <img
          src={ASSETS.logo}
          alt={`Logo ${SITE.name}`}
          className="h-20 w-auto object-contain"
        />
      </div>
    </footer>
  )
}
