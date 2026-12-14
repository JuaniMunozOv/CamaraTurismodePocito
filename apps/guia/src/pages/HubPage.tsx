import { Link } from 'react-router-dom'
import { GuideLayout } from '@/components/GuideLayout'
import { useGuide } from '@/components/guide-context'
import { SectionIcon } from '@/components/ui'
import { usePageMeta } from '@/lib/meta'

export function HubPage() {
  const { config, sections } = useGuide()
  usePageMeta(`${config.hub_title} — ${config.brand_name}`)

  return (
    <GuideLayout brand={config.brand_name}>
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-olive">{config.hub_kicker}</p>
          <h1 className="mt-2 font-display text-4xl text-ink">{config.hub_title}</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">{config.hub_text}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {sections.map((section) => (
            <Link
              key={section.slug}
              to={`/seccion/${section.slug}`}
              className="flex aspect-square flex-col items-center justify-center rounded-3xl border border-clay/10 bg-paper p-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-clay/30"
            >
              <span className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-olive/10 text-olive sm:h-20 sm:w-20">
                <SectionIcon name={section.icon} className="h-8 w-8 sm:h-10 sm:w-10" />
              </span>
              <span className="text-sm font-bold leading-tight text-ink">{section.title}</span>
            </Link>
          ))}
        </div>
        {config.site_url && (
          <p className="mt-10 text-center text-sm text-muted">
            Sitio de la Cámara:{' '}
            <a className="font-semibold text-clay" href={config.site_url}>
              {config.site_url.replace(/^https?:\/\//, '')}
            </a>
          </p>
        )}
    </GuideLayout>
  )
}
