import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useGuide } from '@/components/guide-context'
import { usePageMeta } from '@/lib/meta'

export function WelcomePage() {
  const { config } = useGuide()
  usePageMeta(`${config.welcome_title} — Guía turística`)

  return (
    <div className="relative min-h-dvh">
        <img
          src="./images/vinas.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/25 via-ink/55 to-ink/85" />
        <div className="relative mx-auto flex min-h-dvh max-w-lg flex-col justify-end px-5 py-10 text-paper">
          <img src="./images/logo.png" alt="" className="mb-6 h-20 w-20 object-contain" />
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-peach">
            {config.welcome_kicker}
          </p>
          <h1 className="mt-2 font-display text-5xl leading-none">{config.welcome_title}</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-sand">{config.welcome_text}</p>
          <Link
            to="/guia"
            className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-peach px-6 py-4 text-center text-lg font-bold text-clay-deep shadow-lg"
          >
            Entrar a la guía
          </Link>
          <p className="mt-6 flex items-center gap-2 text-sm text-sand/90">
            <MapPin className="h-4 w-4" />
            {config.origin_address || config.origin_name}
          </p>
      </div>
    </div>
  )
}
